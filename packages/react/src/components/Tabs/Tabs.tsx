'use client';

import {
  Children,
  cloneElement,
  CSSProperties,
  isValidElement,
  JSX,
  KeyboardEvent,
  ReactElement,
  RefAttributes,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';

import { TabsProps } from './Tabs.types';

import clsx from 'clsx';

import { animate } from './animate';
import { TabScrollButton } from './TabScrollButton';

import { useEnhancedEffect, useEvent, useForkRef } from '../../hooks';
import { useDefaultProps } from '../../theming';
import { debounce, ownerDocument, ownerWindow } from '../../utils';
import { Divider } from '../Divider';

type Overflow = 'visible' | 'hidden' | 'clip' | 'scroll' | 'auto';

const ScrollbarSize = ({
  onChange,
  style,
  ...props
}: {
  onChange: (height: number) => void;
  style?: CSSProperties;
  [key: string]: any;
}) => {
  const scrollbarHeight = useRef<number>(0);
  const nodeRef = useRef<HTMLDivElement>(null);

  const setMeasurements = () => {
    if (nodeRef.current) {
      scrollbarHeight.current = nodeRef.current.offsetHeight - nodeRef.current.clientHeight;
    }
  };

  useEnhancedEffect(() => {
    if (nodeRef.current && scrollbarHeight.current) {
      const handleResize = debounce(() => {
        const prevHeight = scrollbarHeight.current;
        setMeasurements();

        if (prevHeight !== scrollbarHeight.current) {
          onChange(scrollbarHeight.current);
        }
      });

      const containerWindow = ownerWindow(nodeRef.current);
      containerWindow.addEventListener('resize', handleResize);

      return () => {
        handleResize.clear();
        containerWindow.removeEventListener('resize', handleResize);
      };
    }
  }, [onChange]);

  useEffect(() => {
    setMeasurements();
    onChange(scrollbarHeight.current);
  }, [onChange]);

  return (
    <div
      ref={nodeRef}
      style={{
        width: 99,
        height: 99,
        position: 'absolute',
        top: -9999,
        overflow: 'scroll',
        ...style,
      }}
      {...props}
    />
  );
};

const nextItem = (list: HTMLDivElement, item: HTMLElement | null) => {
  if (list === item) {
    return list.firstChild as HTMLElement;
  }

  if (item && item.nextElementSibling) {
    return item.nextElementSibling as HTMLElement;
  }

  return list.firstChild as HTMLElement;
};

const previousItem = (list: HTMLDivElement, item: HTMLElement | null) => {
  if (list === item) {
    return list.lastChild as HTMLElement;
  }

  if (item && item.previousElementSibling) {
    return item.previousElementSibling as HTMLElement;
  }

  return list.lastChild as HTMLElement;
};

const moveFocus = (
  list: HTMLDivElement,
  currentFocus: HTMLElement | null,
  traversalFunction: (list: HTMLDivElement, item: HTMLElement | null) => HTMLElement | null
) => {
  let wrappedOnce = false;
  let nextFocus = traversalFunction(list, currentFocus);

  while (nextFocus) {
    // Prevent infinite loop.
    if (nextFocus === list.firstChild) {
      if (wrappedOnce) {
        return;
      }

      wrappedOnce = true;
    }

    const nextFocusDisabled = nextFocus.getAttribute('aria-disabled') === 'true';

    if (!nextFocus.hasAttribute('tabindex') || nextFocusDisabled) {
      // Move to the next element.
      nextFocus = traversalFunction(list, nextFocus);
    } else {
      nextFocus.focus();
      return;
    }
  }
};

const defaultIndicatorStyle: { [key: string]: number } = {};
let warnedOnceTabPresent = false;

/**
 * Tabs organize content across different screens and views, and let the user navigate between them.
 */
export const Tabs = ({ ref, ...inProps }: TabsProps & RefAttributes<HTMLDivElement>) => {
  const {
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    action,
    centered = false,
    children: childrenProp,
    className,
    style,
    component: Component = 'div',
    allowScrollButtonsMobile = false,
    indicatorColor = 'primary',
    onChange,
    ScrollButtonComponent = TabScrollButton,
    scrollButtons = 'auto',
    selectionFollowsFocus,
    slots = {},
    TabIndicatorAlignment = 'center',
    TabIndicatorSlidingAnimation = 'slide',
    TabIndicatorPosition = 'bottom',
    TabIndicatorWidth = '100%',
    TabIndicatorProps = {},
    TabScrollButtonProps = {},
    value,
    variant = 'standard',
    rounded,
    visibleScrollbar = false,
  } = useDefaultProps({ props: inProps, name: 'ESTabs' });

  const scrollable = variant === 'scrollable';

  const scrollStart = 'scrollLeft';
  const start = 'left';
  const end = 'right';
  const clientSize = 'clientWidth';
  const size = 'width';

  if (centered && scrollable) {
    console.error(
      'You can not use the `centered={true}` and `variant="scrollable"` properties ' +
        'at the same time on a `Tabs` component.'
    );
  }

  const [mounted, setMounted] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState(defaultIndicatorStyle);
  const [displayStartScroll, setDisplayStartScroll] = useState(false);
  const [displayEndScroll, setDisplayEndScroll] = useState(false);
  const [updateScrollObserver, setUpdateScrollObserver] = useState(false);

  const [scrollerStyle, setScrollerStyle] = useState<{ overflow: Overflow | null; scrollbarWidth: number }>({
    overflow: 'hidden',
    scrollbarWidth: 0,
  });

  // The map is built up front rather than while the children are cloned, so that the metadata helpers below can read
  // it without depending on the order in which the render body runs.
  const valueToIndex = useMemo(() => {
    const map = new Map();
    let index = 0;

    Children.forEach(childrenProp, (child) => {
      if (!isValidElement<{ value?: unknown }>(child)) {
        return;
      }

      map.set(child.props.value === undefined ? index : child.props.value, index);
      index += 1;
    });

    return map;
  }, [childrenProp]);

  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const scrollAnimationRef = useRef<(() => void) | null>(null);
  const scrollTargetRef = useRef<number | null>(null);
  const handleRootRef = useForkRef(rootRef, ref);

  const getTabsMeta = () => {
    const tabsNode = tabsRef.current;
    let tabsMeta;

    if (tabsNode) {
      const rect = tabsNode.getBoundingClientRect();

      // create a new object with ClientRect class props + scrollLeft
      tabsMeta = {
        clientWidth: tabsNode.clientWidth,
        scrollLeft: tabsNode.scrollLeft,
        scrollTop: tabsNode.scrollTop,
        scrollWidth: tabsNode.scrollWidth,
        top: rect.top,
        bottom: rect.bottom,
        left: rect.left,
        right: rect.right,
      };
    }

    let tabMeta;

    if (tabListRef.current && tabsNode && value !== false) {
      const children = tabListRef.current.children;

      if (children.length > 0) {
        const tab = children[valueToIndex.get(value)];

        if (process.env.NODE_ENV !== 'production') {
          if (!tab) {
            console.error(
              [
                `The \`value\` provided to the Tabs component is invalid.`,
                `None of the Tabs' children match with "${value}".`,
                valueToIndex.keys
                  ? `You can provide one of the following values: ${Array.from(valueToIndex.keys()).join(', ')}.`
                  : null,
              ].join('\n')
            );
          }
        }

        tabMeta = tab ? tab.getBoundingClientRect() : null;

        if (
          tabsMeta &&
          !warnedOnceTabPresent &&
          tabMeta &&
          tabMeta.width === 0 &&
          tabMeta.height === 0 &&
          // if the whole Tabs component is hidden, don't warn
          tabsMeta.clientWidth !== 0
        ) {
          tabsMeta = null;

          console.error(
            [
              'The `value` provided to the Tabs component is invalid.',
              `The Tab with this \`value\` ("${value}") is not part of the document layout.`,
              "Make sure the tab item is present in the document or that it's not `display: none`.",
            ].join('\n')
          );

          warnedOnceTabPresent = true;
        }
      }
    }

    return { tabsMeta, tabMeta };
  };

  const updateIndicatorState = useEvent(() => {
    const { tabsMeta, tabMeta } = getTabsMeta();
    let startValue = 0;
    let modifiedIndicatorWidth = 0;

    if (tabMeta && tabsMeta) {
      startValue = tabMeta[start] - tabsMeta[start] + tabsMeta.scrollLeft;
    }

    if (tabMeta && indicatorStyle[size] && TabIndicatorAlignment) {
      const sizeDiff = tabMeta[size] - indicatorStyle[size];

      switch (TabIndicatorAlignment) {
        case 'center':
          startValue += sizeDiff / 2;
          break;
        case 'right':
          startValue += sizeDiff;
      }
    }

    if (TabIndicatorWidth) {
      const isWidthInPx = TabIndicatorWidth.includes('px');
      const isWidthInPercentage = TabIndicatorWidth.includes('%');
      const indicatorWidthInPx = +TabIndicatorWidth.split('px')[0];
      const indicatorWidthOfTabWidth = (+TabIndicatorWidth.split('%')[0] / 100) * (tabMeta ? tabMeta[size] : 0);

      modifiedIndicatorWidth = isWidthInPx
        ? indicatorWidthInPx
        : isWidthInPercentage
          ? indicatorWidthOfTabWidth
          : +TabIndicatorWidth;
    }

    const newIndicatorStyle = {
      [start]: startValue,
      // May be wrong until the font is loaded.
      [size]: tabMeta ? (TabIndicatorWidth ? modifiedIndicatorWidth : tabMeta[size]) : 0,
    };

    // IE11 support, replace with Number.isNaN
    if (isNaN(indicatorStyle[start]) || isNaN(indicatorStyle[size])) {
      setIndicatorStyle(newIndicatorStyle);
    } else {
      const dStart = Math.abs(indicatorStyle[start] - newIndicatorStyle[start]);
      const dSize = Math.abs(indicatorStyle[size] - newIndicatorStyle[size]);

      if (dStart >= 1 || dSize >= 1) {
        setIndicatorStyle(newIndicatorStyle);
      }
    }
  });

  const scroll = (scrollValue: number, { animation = true }: { animation?: unknown | boolean } = {}) => {
    scrollAnimationRef.current?.();
    scrollAnimationRef.current = null;
    scrollTargetRef.current = null;

    if (animation && tabsRef.current) {
      const element = tabsRef.current;

      if (element[scrollStart] !== scrollValue) {
        scrollTargetRef.current = scrollValue;

        scrollAnimationRef.current = animate(scrollStart, element, scrollValue, {
          duration: 300,
          onComplete: () => {
            scrollAnimationRef.current = null;
            scrollTargetRef.current = null;
          },
        });
      }
    } else if (tabsRef.current) {
      tabsRef.current[scrollStart] = scrollValue;
    }
  };

  const moveTabsScroll = (delta: number) => {
    if (tabsRef.current) {
      const scrollValue = (scrollTargetRef.current ?? tabsRef.current[scrollStart]) + delta;

      scroll(scrollValue);
    }
  };

  const getScrollSize = () => {
    if (tabsRef.current && tabListRef.current) {
      const containerSize = tabsRef.current[clientSize];
      let totalSize = 0;
      const children = Array.from(tabListRef.current.children);

      for (let i = 0; i < children.length; i += 1) {
        const tab = children[i];

        if (totalSize + tab[clientSize] > containerSize) {
          // If the first item is longer than the container size, then only scroll
          // by the container size.
          if (i === 0) {
            totalSize = containerSize;
          }

          break;
        }

        totalSize += tab[clientSize];
      }

      return totalSize;
    }

    return 0;
  };

  const handleStartScrollClick = () => {
    moveTabsScroll(-1 * getScrollSize());
  };

  const handleEndScrollClick = () => {
    moveTabsScroll(getScrollSize());
  };

  const handleScrollbarSizeChange = useCallback((scrollbarWidth: number) => {
    setScrollerStyle({
      overflow: null,
      scrollbarWidth,
    });
  }, []);

  const getConditionalElements = () => {
    const conditionalElements: {
      scrollbarSizeListener: JSX.Element | null;
      scrollButtonStart: JSX.Element | null;
      scrollButtonEnd: JSX.Element | null;
    } = {
      scrollbarSizeListener: null,
      scrollButtonStart: null,
      scrollButtonEnd: null,
    };

    conditionalElements.scrollbarSizeListener = scrollable ? (
      <ScrollbarSize className="es-tabs__scrollbar-size" onChange={handleScrollbarSizeChange} />
    ) : null;

    const scrollButtonsActive = displayStartScroll || displayEndScroll;
    const showScrollButtons =
      scrollable && ((scrollButtons === 'auto' && scrollButtonsActive) || scrollButtons === true);

    const tabListHeight = tabListRef.current?.clientHeight;

    conditionalElements.scrollButtonStart = showScrollButtons ? (
      <ScrollButtonComponent
        direction="left"
        disabled={!displayStartScroll}
        slots={{ StartScrollButtonIcon: slots.StartScrollButtonIcon }}
        tabListHeight={tabListHeight}
        onClick={handleStartScrollClick}
        {...TabScrollButtonProps}
        className={clsx(
          'es-tabs__scroll-button',
          !allowScrollButtonsMobile && 'es-tabs__scroll-button--hide-mobile',
          TabScrollButtonProps.className
        )}
      />
    ) : null;

    conditionalElements.scrollButtonEnd = showScrollButtons ? (
      <ScrollButtonComponent
        direction="right"
        disabled={!displayEndScroll}
        slots={{ EndScrollButtonIcon: slots.EndScrollButtonIcon }}
        tabListHeight={tabListHeight}
        onClick={handleEndScrollClick}
        {...TabScrollButtonProps}
        className={clsx(
          'es-tabs__scroll-button',
          !allowScrollButtonsMobile && 'es-tabs__scroll-button--hide-mobile',
          TabScrollButtonProps.className
        )}
      />
    ) : null;

    return conditionalElements;
  };

  const scrollSelectedIntoView = useEvent((animation: boolean) => {
    const { tabsMeta, tabMeta } = getTabsMeta();
    const tabScrollButtonOffset = rootRef.current
      ?.querySelector('.es-tab-scroll-button')
      ?.getBoundingClientRect().width;

    if (!tabMeta || !tabsMeta) {
      return;
    }

    if (tabMeta[start] < tabsMeta[start]) {
      // left side of button is out of view
      const nextScrollStart = tabsMeta[scrollStart] + (tabMeta[start] - tabsMeta[start]);
      scroll(nextScrollStart - (tabScrollButtonOffset ? tabScrollButtonOffset : 0), { animation });
    } else if (tabMeta[end] > tabsMeta[end]) {
      // right side of button is out of view
      const nextScrollStart = tabsMeta[scrollStart] + (tabMeta[end] - tabsMeta[end]);
      scroll(nextScrollStart + (tabScrollButtonOffset ? tabScrollButtonOffset : 0), { animation });
    }
  });

  const updateScrollButtonState = useEvent(() => {
    if (scrollable && scrollButtons !== false) {
      setUpdateScrollObserver(!updateScrollObserver);
    }
  });

  useEffect(() => {
    const handleResize = debounce(() => {
      // If the Tabs component is replaced by Suspense with a fallback, the last
      // ResizeObserver's handler that runs because of the change in the layout is trying to
      // access a dom node that is no longer there (as the fallback component is being shown instead).
      if (tabsRef.current) {
        updateIndicatorState();
      }
    });

    let resizeObserver: ResizeObserver;

    const handleMutation = (records: MutationRecord[]) => {
      records.forEach((record) => {
        record.removedNodes.forEach((item) => {
          if (item.nodeType === Node.ELEMENT_NODE) {
            resizeObserver?.unobserve(item as HTMLElement);
          }
        });

        record.addedNodes.forEach((item) => {
          if (item.nodeType === Node.ELEMENT_NODE) {
            resizeObserver?.observe(item as HTMLElement);
          }
        });
      });

      handleResize();
      updateScrollButtonState();
    };

    if (tabsRef.current && tabListRef.current) {
      const win = ownerWindow(tabsRef.current);
      win.addEventListener('resize', handleResize);

      let mutationObserver: MutationObserver;

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(handleResize);

        Array.from(tabListRef.current.children).forEach((child) => {
          resizeObserver.observe(child);
        });
      }

      if (typeof MutationObserver !== 'undefined') {
        mutationObserver = new MutationObserver(handleMutation);

        mutationObserver.observe(tabListRef.current, {
          childList: true,
        });
      }

      return () => {
        handleResize.clear();
        win.removeEventListener('resize', handleResize);
        mutationObserver?.disconnect();
        resizeObserver?.disconnect();
      };
    }
  }, [updateIndicatorState, updateScrollButtonState]);

  /**
   * Toggle visibility of start and end scroll buttons
   * Using IntersectionObserver on first and last Tabs.
   */
  useEffect(() => {
    if (tabListRef.current) {
      const tabListChildren = Array.from(tabListRef.current.children);
      const length = tabListChildren.length;

      if (typeof IntersectionObserver !== 'undefined' && length > 0 && scrollable && scrollButtons !== false) {
        const firstTab = tabListChildren[0];
        const lastTab = tabListChildren[length - 1];
        const observerOptions = {
          root: tabsRef.current,
          threshold: 0.99,
        };

        const handleScrollButtonStart = (entries: IntersectionObserverEntry[]) => {
          setDisplayStartScroll(!entries[0].isIntersecting);
        };

        const firstObserver = new IntersectionObserver(handleScrollButtonStart, observerOptions);
        firstObserver.observe(firstTab);

        const handleScrollButtonEnd = (entries: IntersectionObserverEntry[]) => {
          setDisplayEndScroll(!entries[0].isIntersecting);
        };

        const lastObserver = new IntersectionObserver(handleScrollButtonEnd, observerOptions);
        lastObserver.observe(lastTab);

        return () => {
          firstObserver.disconnect();
          lastObserver.disconnect();
        };
      }

      return undefined;
    }
  }, [scrollable, scrollButtons, updateScrollObserver, childrenProp]);

  useEffect(() => {
    // Before mount the indicator renders inside the selected tab so server markup and hydration agree;
    // afterwards it moves to a sibling that can be positioned from measured geometry. The extra render
    // is what performs that hand-off.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    updateIndicatorState();
  });

  useEffect(() => {
    // Don't animate on the first render.
    scrollSelectedIntoView(defaultIndicatorStyle !== indicatorStyle);
  }, [scrollSelectedIntoView, indicatorStyle]);

  useEffect(() => {
    return () => {
      scrollAnimationRef.current?.();
      scrollAnimationRef.current = null;
      scrollTargetRef.current = null;
    };
  }, []);

  useImperativeHandle(
    action,
    () => ({
      updateIndicator: updateIndicatorState,
      updateScrollButtons: updateScrollButtonState,
    }),
    [updateIndicatorState, updateScrollButtonState]
  );

  const indicator = (
    <span
      key={TabIndicatorSlidingAnimation === 'expand' ? indicatorStyle[start] : undefined}
      {...TabIndicatorProps}
      className={clsx(
        'es-tabs__indicator',
        `es-tabs__indicator--position--${TabIndicatorPosition}`,
        `es-tabs__indicator--color--${indicatorColor}`,
        `es-tabs__indicator--sliding-animation--${TabIndicatorSlidingAnimation}`,
        TabIndicatorProps.className
      )}
      style={{
        ...indicatorStyle,
        ...TabIndicatorProps.style,
      }}
    />
  );

  const children = Children.toArray(childrenProp)
    .filter((child): child is ReactElement<any> => isValidElement(child))
    .map((child, childIndex) => {
      const childValue = child.props.value === undefined ? childIndex : child.props.value;
      const selected = childValue === value;

      return cloneElement(child, {
        fullWidth: variant === 'full-width',
        indicator: selected && !mounted && indicator,
        selected,
        selectionFollowsFocus,
        onChange,
        rounded,
        value: childValue,
        ...(childIndex === 0 && value === false && !child.props.tabIndex ? { tabIndex: 0 } : {}),
      });
    });

  const handleKeyDown = (event: KeyboardEvent) => {
    if (tabListRef.current) {
      const list = tabListRef.current;
      const currentFocus = ownerDocument(list).activeElement as HTMLElement;
      // Keyboard navigation assumes that [role="tab"] are siblings
      // though we might warn in the future about nested, interactive elements
      // as a a11y violation
      const role = currentFocus.getAttribute('role');

      if (role !== 'tab') {
        return;
      }

      const previousItemKey = 'ArrowLeft';
      const nextItemKey = 'ArrowRight';

      switch (event.key) {
        case previousItemKey:
          event.preventDefault();
          moveFocus(list, currentFocus, previousItem);
          break;
        case nextItemKey:
          event.preventDefault();
          moveFocus(list, currentFocus, nextItem);
          break;
        case 'Home':
          event.preventDefault();
          moveFocus(list, null, nextItem);
          break;
        case 'End':
          event.preventDefault();
          moveFocus(list, null, previousItem);
          break;
        default:
          break;
      }
    }
  };

  // Builds the scroll buttons from the measured geometry of the tab list, so it reads refs during
  // render by design; the values it produces are only ever used for presentation.
  // eslint-disable-next-line react-hooks/refs
  const conditionalElements = getConditionalElements();

  return (
    <Component
      ref={handleRootRef}
      className={clsx('es-tabs', className)}
      style={{ ...style, '--es-tabs-scrollbar-width': `-${scrollerStyle.scrollbarWidth}px` } as React.CSSProperties}
    >
      {conditionalElements.scrollButtonStart}
      {conditionalElements.scrollbarSizeListener}
      <div
        ref={tabsRef}
        className={clsx(
          'es-tabs__scroller',
          !scrollable && 'es-tabs__scroller--fixed',
          scrollable && !visibleScrollbar && 'es-tabs__scroller--hide-scrollbar',
          !!scrollable && 'es-tabs__scroller--scrollable-x'
        )}
      >
        {/* The tablist isn't interactive but the tabs are */}
        <div
          ref={tabListRef}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          className={clsx('es-tabs__flex-container', centered && 'es-tabs__flex-container--centered')}
          role="tablist"
          tabIndex={-1}
          onKeyDown={handleKeyDown}
        >
          {children}
        </div>
        {mounted && indicator}
      </div>
      <Divider className={clsx('es-tabs__tabs-divider', `es-tabs__tabs-divider--position--${TabIndicatorPosition}`)} />
      {conditionalElements.scrollButtonEnd}
    </Component>
  );
};

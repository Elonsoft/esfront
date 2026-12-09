'use client';

import { useEffect, useState } from 'react';

type IState = PermissionState | '';

interface IPushPermissionDescriptor extends PermissionDescriptor {
  name: 'push';
  userVisibleOnly?: boolean;
}

interface IMidiPermissionDescriptor {
  name: 'midi';
  sysex?: boolean;
}

interface IDevicePermissionDescriptor {
  name: 'camera' | 'microphone' | 'speaker';
  deviceId?: string;
}

export type IPermissionDescriptor =
  | PermissionDescriptor
  | IPushPermissionDescriptor
  | IMidiPermissionDescriptor
  | IDevicePermissionDescriptor;

/**
 * The hook that queries permission status of browser APIs.
 * @param permissionDesc The PermissionDescriptor object.
 * @returns The PermissionStatus.
 */
export const usePermission = (permissionDesc: IPermissionDescriptor): IState => {
  const [state, setState] = useState<IState>('');
  const { name } = permissionDesc;
  const userVisibleOnly = 'userVisibleOnly' in permissionDesc ? permissionDesc.userVisibleOnly : undefined;
  const sysex = 'sysex' in permissionDesc ? permissionDesc.sysex : undefined;
  const deviceId = 'deviceId' in permissionDesc ? permissionDesc.deviceId : undefined;

  useEffect(() => {
    if (!navigator.permissions) {
      return;
    }

    let mounted = true;
    let permissionStatus: PermissionStatus | null = null;

    const onChange = () => {
      if (!mounted) {
        return;
      }

      setState(() => permissionStatus?.state ?? '');
    };

    navigator.permissions
      .query(permissionDesc as any)
      .then((status) => {
        if (!mounted) {
          return;
        }

        permissionStatus = status;
        permissionStatus.addEventListener('change', onChange);
        onChange();
      })
      .catch(() => {
        if (mounted) {
          setState('');
        }
      });

    return () => {
      mounted = false;

      if (permissionStatus) {
        permissionStatus.removeEventListener('change', onChange);
        permissionStatus = null;
      }
    };
  }, [name, userVisibleOnly, sysex, deviceId]);

  return state;
};

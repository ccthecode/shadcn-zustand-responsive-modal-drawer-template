"use client"
import { ResponsiveModal } from '@/components/modal';
import { useMountedState } from "react-use";

export const ModalProvider = () => {
  const isMounted = useMountedState();

  if (!isMounted) {
    return null;
  }
  return (
    <>
      <ResponsiveModal/>
    </>
  )
}


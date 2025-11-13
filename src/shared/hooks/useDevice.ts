import {useEffect, useState} from "react";

export type DeviceType = 'desktop' | 'mobile' | 'tablet'

const isMobileDevice = window.innerWidth < 768
const isTabletDevice = window.innerWidth > 768 && window.innerWidth < 900

const defValue = isMobileDevice && 'mobile' || isTabletDevice && 'tablet' || 'desktop'

export const useDevice = () => {
  const [device, setDevice] = useState<DeviceType>(defValue)

  const handleResize = () => {
    if (window.innerWidth < 768) {
      setDevice('mobile')
    }
    if (window.innerWidth > 768 && window.innerWidth < 900) {
      setDevice('tablet')
    }
    if (window.innerWidth > 900) {
      setDevice('desktop')
    }
  }

  const isMobile = device === 'mobile'
  const isTablet = device === 'tablet'
  const isDesktop = device === 'desktop'

  useEffect(() => {
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return {
    isMobile,
    isTablet,
    isDesktop
  }
}
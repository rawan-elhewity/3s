import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // التمرير إلى الأعلى عند تغيير المسار
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth' // تمرير سلس
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
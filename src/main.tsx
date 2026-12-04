import { MotionConfig } from 'framer-motion';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import App from '@/App';
import { store } from '@/app/store';
import './index.css';

// الموقع عربي: الاتجاه من اليمين للشمال حتى لو اتعرض جوه صفحة تانية
document.documentElement.lang = 'ar';
document.documentElement.dir = 'rtl';

// كل زيارة تبدأ من أول الصفحة (علشان الـ Preloader والـ Hero)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      {/* reducedMotion="user" = بيحترم إعداد "تقليل الحركة" عند المستخدم */}
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </Provider>
  </StrictMode>,
);

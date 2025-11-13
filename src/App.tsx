import { useState, useEffect } from 'react';
import './App.css';
import { LandingPage } from './pages/LandingPage';
import { ShopPage } from './pages/ShopPage';
import { ContactPage } from './pages/ContactPage';

type Page = 'home' | 'shop' | 'contact';

function App() {
  // 使用 URL hash 来管理页面状态
  const getPageFromHash = (): Page => {
    const hash = window.location.hash.slice(1);
    if (hash === 'shop') return 'shop';
    if (hash === 'contact') return 'contact';
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<Page>(getPageFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // 简单的页面切换逻辑
  // 在实际项目中，应该使用 React Router 等路由库
  const renderPage = () => {
    switch (currentPage) {
      case 'shop':
        return <ShopPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <LandingPage />;
    }
  };

  return renderPage();
}

export default App;

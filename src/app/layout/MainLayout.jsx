import { Outlet } from 'react-router-dom';
import { SiteHeader } from '../../components/navigation/SiteHeader';
import { SiteFooter } from '../../components/footer/SiteFooter';
import { PdfPreviewDialog } from '../../components/common/PdfPreviewDialog';

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <PdfPreviewDialog />
    </div>
  );
}

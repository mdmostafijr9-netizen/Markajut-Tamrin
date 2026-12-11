import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {DepartmentsSection} from './components/DepartmentsSection';
import {ScheduleSection} from './components/ScheduleSection';
import {DirectorSection} from './components/DirectorSection';
import {AdmissionSection} from './components/AdmissionSection';
import {CampusFooterSection} from './components/CampusFooterSection';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="print-exclude">
        <Navbar />
      </div>
      <main>
        <div className="print-exclude">
          <HeroSection />
          <DepartmentsSection />
          <ScheduleSection />
          <DirectorSection />
        </div>
        <AdmissionSection />
        <div className="print-exclude">
          <CampusFooterSection />
        </div>
      </main>
    </div>
  );
}

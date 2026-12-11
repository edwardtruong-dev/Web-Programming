import Ex1_BioField from './exercises/Ex1_BioField';
import Ex2_ContactForm from './exercises/Ex2_ContactForm';
import Ex3_SkillPicker from './exercises/Ex3_SkillPicker';
import MultiStepRegistration from './MultiStepRegistration';
import StudentProfileEditor from './StudentProfileEditor';

export default function App() {
  return (
    <main style={{ maxWidth: 680, margin: '0 auto', padding: 20, fontFamily: 'Segoe UI, sans-serif', background: '#f8fafc' }}>
      <h1 style={{ color: '#15803d' }}>Week 13 Monday — React Forms (Truong Phat Thuan)</h1>
      <Ex1_BioField />
      <Ex2_ContactForm />
      <Ex3_SkillPicker />
      <MultiStepRegistration />
      <StudentProfileEditor />
    </main>
  );
}
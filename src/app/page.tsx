import Header from '@/components/Header';
import Footer from '@/components/Footer';
import About from '@/components/About';
import ProjectsList from '@/components/ProjectsList';
import Skills from '@/components/Skills';

export default function Home() {
    return (
        <main className="min-h-screen bg-[#FA9CC6] text-[#151515] selection:bg-[#ea638c] selection:text-white flex flex-col">
            <Header />
            <div className="flex-grow pt-24">
                <About />
                <ProjectsList />
                <Skills />
            </div>
            <Footer />
        </main>
    );
}

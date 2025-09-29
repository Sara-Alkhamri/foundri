"use client";
export default function Nav() {
    return (
        <header className="fixed inset-x-0 top-0 z-50">
            <div className="container flex items-center justify-between py-4">
                <div className="font-bold tracking-tight text-xl">Foundri</div>
                <nav className="flex gap-6 text-sm">
                    <a href="#work" className="opacity-80 hover:opacity-100">Work</a>
                    <a href="#services" className="opacity-80 hover:opacity-100">Services</a>
                    <a href="#about" className="opacity-80 hover:opacity-100">About</a>
                    <a href="#contact" className="opacity-80 hover:opacity-100">Contact</a>
                </nav>
            </div>
        </header>
    );
}

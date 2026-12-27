function footer() {
  const newDate = new Date();
  const year = newDate.getFullYear();

  return (
    <footer className="flex min-h-[6vh] flex-col items-center border-t border-orange-500/40 bg-zinc-900/80 py-2 text-center text-white backdrop-blur-md sm:flex-row sm:justify-between sm:py-3">
      <section className="text-base sm:pl-4 md:pl-8 lg:pl-16">
        Wander<span className="text-orange-400">Lust</span>
      </section>
      <section className="text-base sm:pr-4 md:pr-16 lg:pr-24">
        <span className="mr-2">&copy;</span>
        {year} All Rights Reserved
      </section>
    </footer>
  );
}

export default footer;

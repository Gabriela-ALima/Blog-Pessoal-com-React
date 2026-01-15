function Home() {
  return (
    <>
      <main className="bg-indigo-900 flex justify-center">
        <section className="container grid grid-cols-2 text-white">
          <article className="flex flex-col gap-4 items-center justify-center py-4">
             <h1 className="text-5xl font-bold">Seja Bem Vinde!</h1>
             <p>Expresse aqui seus pensamentos e opiniões</p>
             <button>
                Nova Postagem
                </button>
          </article>
          <figure>
            <img src="https://i.imgur.com/fyfri1v.png" alt=""/>
          </figure>
        </section>
      </main>
    </>
  );
}
export default Home;

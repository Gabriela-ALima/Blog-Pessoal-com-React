import React from 'react'

function Home() {
  return (
    <>
      <div
        style={{
          backgroundColor: "#312e81",
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            color: 'white',
            width: '100%',
            maxWidth: '1280px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
            }}
          >
            <h2
              style={{
                fontSize: '3rem',
                fontWeight: 'bold',
              }}
            >
              Seja bem vinde!
            </h2>

            <p
              style={{
                fontSize: '1.25rem',
                textAlign: 'center',
              }}
            >
              Crie, compartilhe e acompanhe suas postagens em um só lugar.
            </p>

            <div
              style={{
                display: 'flex',
                gap: '1rem',
              }}
            >
              <button
                style={{
                  borderRadius: '0.5rem',
                  color: 'white',
                  backgroundColor: 'transparent',
                  border: '2px solid white',
                  padding: '0.5rem 1rem',
                  cursor: 'pointer',
                  fontSize: '1rem',
                }}
              >
                Nova Postagem
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <img
              src="https://i.imgur.com/fyfri1v.png"
              alt="Imagem página Home"
              loading="lazy"
              style={{
                width: '66%',
              }}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home

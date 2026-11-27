import { useState } from 'react'
import { produktyStartowe } from './produkty.js'

function App() {
  const [koszyk, setKoszyk] = useState([])

  function dodajDoKoszyka(produkt) {
    const istnieje = koszyk.find(pozycja => pozycja.id === produkt.id)

    if (istnieje) {
      setKoszyk(
        koszyk.map(pozycja =>
          pozycja.id === produkt.id ? { ...pozycja, ilosc: pozycja.ilosc + 1 } : pozycja
        )
      )
    } else {
      setKoszyk([...koszyk, { ...produkt, ilosc: 1 }])
    }
  }

  function zmienIlosc(id, delta) {
    setKoszyk(
      koszyk.map(pozycja =>
        pozycja.id === id
          ? { ...pozycja, ilosc: Math.max(1, pozycja.ilosc + delta) }
          : pozycja
      )
    )
  }

  function usunZKoszyka(id) {
    setKoszyk(koszyk.filter(pozycja => pozycja.id !== id))
  }

  const suma = koszyk.reduce((suma, pozycja) => suma + pozycja.cena * pozycja.ilosc, 0)
  const liczbaPozycji = koszyk.reduce((suma, pozycja) => suma + pozycja.ilosc, 0)

  return (
    <div className="container mt-4">
      <h1>Sklep internetowy</h1>

      <div className="row g-3">
        {produktyStartowe.map(produkt => (
          <div key={produkt.id} className="col-12 col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="card-title h5">{produkt.nazwa}</h3>
                <p className="text-body-secondary mb-2">{produkt.cena.toFixed(2)} zł</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => dodajDoKoszyka(produkt)}
                >
                  Dodaj do koszyka
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="h4 mt-4">Koszyk ({liczbaPozycji})</h2>

      {koszyk.length === 0 ? (
        <div className="alert alert-secondary">Koszyk jest pusty</div>
      ) : (
        <>
          <ul className="list-group mb-3">
            {koszyk.map(pozycja => (
              <li
                key={pozycja.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <span>{pozycja.nazwa}</span>

                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => zmienIlosc(pozycja.id, -1)}
                  >
                    −
                  </button>
                  <span>{pozycja.ilosc}</span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => zmienIlosc(pozycja.id, 1)}
                  >
                    +
                  </button>

                  <span className="ms-3">{(pozycja.cena * pozycja.ilosc).toFixed(2)} zł</span>

                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => usunZKoszyka(pozycja.id)}
                  >
                    Usuń
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <p className="fw-bold">Suma: {suma.toFixed(2)} zł</p>
        </>
      )}
    </div>
  )
}

export default App

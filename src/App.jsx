import { useEffect, useState } from 'react'
import './index.css'

//Rus

//БЕЗ ПОДСКАЗОК:
//Создайте интерфейс для конвертации валют с загрузкой данных валют из API Frankfurter в state,
// динамическим отображением options в select,
// обработкой выбранных валют, ввода суммы, расчётом конвертации через асинхронную функцию с try/catch/finally,
// отображением результата в UI, проверкой, что сумма больше 0, и состояниями для загрузки и ошибок.

//C ПОДСКАЗКАМИ:
/*
// 1 - Получите массив всех валют из API Frankfurter и запишите его в state.
// 2 - Используя map, динамически создайте options внутри select.
// 3 - Получите значения выбранных валют из обоих select и запишите их в state fromCurrency и toCurrency.
// 4 - Создайте state для записи amount из input. Запишите данные из input в этот state.
// 5 - Создайте вторую асинхронную функцию для получения значения конвертации двух валют. Запишите результат конвертации в новый state - convertedAmount. Покажите результат в интерфейсе.
// 6 - Добавьте в обе функции блоки try/catch/finally. Создайте state для loading (true/false) и error ("Сообщение ошибки").
// 7 - Внедрите логику отображения загрузки и ошибок в интерфейсе.
// 8 - Добавьте проверку, чтобы amount был больше 0.
*/

//https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD

const API_URL = 'https://api.frankfurter.dev/v1/'

function App() {
  const [amount, setAmount] = useState(100)
  const [result, setResult] = useState('')

  const [currencies, setCurrencies] = useState([])
  const [currencyFrom, setCurrencyFrom] = useState('USD')
  const [currencyTo, setCurrencyTo] = useState('AUD')

  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  async function convert() {
    setErr('')
    if (currencyFrom === currencyTo) {
      setResult(amount)
      return
    }
    if (!amount || amount <= 0) {
      setErr('Error amount not valid!')
      return
    }
    try {
      setLoading(true)
      const res = await fetch(
        `${API_URL}latest?amount=${amount}&from=${currencyFrom}&to=${currencyTo}`,
      )
      const data = await res.json()
      setResult(data.rates[currencyTo])
    } catch {
      setErr('Failed to convert currencies')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    async function getCurrency() {
      try {
        const resp = await fetch(`${API_URL}currencies`)
        const data = await resp.json()
        const allCurrencies = Object.keys(data)
        setCurrencies(allCurrencies)
      } catch {
        setErr('Failed get currencies')
      }
    }

    if (!currencies.length) {
      getCurrency()
    }
  }, [])

  return (
    <div className="app">
      <h1>Currency Exchange Calculator</h1>
      {err && <p className="error">{err}</p>}
      <div className="converter-container">
        <p className="error"></p>

        <div className="input-group">
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-field"
          />
          <select
            className="dropdown"
            value={currencyFrom}
            onChange={(e) => setCurrencyFrom(e.target.value)}
          >
            {currencies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <span className="arrow">→</span>
          <select
            className="dropdown"
            value={currencyTo}
            onChange={(e) => setCurrencyTo(e.target.value)}
          >
            {currencies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <button className="convert-button" onClick={convert}>
          Convert
        </button>
        {loading && <p className="loading">Converting...</p>}
        {!loading && result && (
          <p className="result">
            {result} {currencyTo}
          </p>
        )}
      </div>
    </div>
  )
}

export default App

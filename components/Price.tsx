import { usd } from "@/lib/content"

// Both prices are in the page (good for search). The switch is pure CSS: no script.
export function Price({ pkr }: { pkr: number }) {
  return <><span className="cur-pkr">Rs {pkr.toLocaleString("en-US")}</span><span className="cur-usd">{usd(pkr)}</span></>
}
export function CurrencySwitch({ id }: { id: string }) {
  return (
    <fieldset className="cur-switch">
      <legend className="sr-cur">Show ERP prices for</legend>
      <label><input type="radio" name={id} defaultChecked /><span>Pakistan (PKR)</span></label>
      <label><input type="radio" name={id} className="pick-usd" /><span>Outside Pakistan (USD)</span></label>
    </fieldset>
  )
}

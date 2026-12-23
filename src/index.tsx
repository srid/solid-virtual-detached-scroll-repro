import { render } from "@solidjs/web";
import { createSignal } from "solid-js";
import { VirtualList } from "@solid-primitives/virtual";

function App() {
  const [count, setCount] = createSignal(1000);
  const rows = () => Array.from({ length: count() }, (_, i) => i);
  let host!: HTMLDivElement;
  let readout!: HTMLPreElement;
  const scroller = () => host.firstElementChild as HTMLElement;

  // What the scroll container says, beside what the list has drawn.
  const look = () => {
    const drawn = [...host.querySelectorAll(".row")].map(row => row.textContent);
    readout.textContent =
      `container scrollTop: ${scroller().scrollTop}\n` +
      `rows drawn: ${drawn.length ? `${drawn[0]} to ${drawn.at(-1)}` : "none"}`;
    requestAnimationFrame(look);
  };
  requestAnimationFrame(look);

  const scrollDown = () => {
    scroller().scrollTop = 6000;
  };
  const move = () => {
    host.parentNode!.append(host);
  };
  const hideShortenShow = () => {
    host.style.display = "none";
    setCount(50);
    setTimeout(() => (host.style.display = ""), 100);
  };

  return (
    <>
      <button id="down" onClick={scrollDown}>
        1. scroll to row 200
      </button>
      <button id="move" onClick={move}>
        2. move the list in the document
      </button>
      <button id="shorten" onClick={hideShortenShow}>
        3. hide, shorten to 50 rows, show
      </button>
      <pre ref={readout} />
      <div />
      <div ref={host}>
        <VirtualList each={rows()} rootHeight={300} rowHeight={30}>
          {row => (
            <div class="row" style={{ height: "30px" }}>
              row {row()}
            </div>
          )}
        </VirtualList>
      </div>
    </>
  );
}

render(() => <App />, document.getElementById("app")!);

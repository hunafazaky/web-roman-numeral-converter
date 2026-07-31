function convertToRoman(num: number): string {
  const romanNumerals: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];

  let number = num;
  const result: string[] = [];

  for (const [value, numeral] of romanNumerals) {
    while (number >= value) {
      result.push(numeral);
      number -= value;
    }
  }

  return result.join("");
}

function renderConverterContent(): string {
  return `
  <h1>Roman Numeral Converter</h1>
    <div class="text-brand-dark mx-auto sm:my-4 md:w-1/2 sm:w-3/4 w-full p-4">
      <section class="text-left mb-6">
        <p class="text-sm text-center text-slate-500">
          Enter a number between 1 and 3999 to convert it to Roman numerals.
        </p>
      </section>

      <section class="search-panel text-sm bg-brand-base border rounded p-4 mb-4">
        <div class="search-row flex flex-col gap-3">
          <label for="number-input" class="text-left py-1 font-medium">
            Number
          </label>
          <div class="flex gap-2 items-center">
            <input
              id="number-input"
              type="number"
              min="1"
              max="3999"
              placeholder="Enter a number"
              class="grow bg-white rounded p-3 border border-slate-300"
            />
            <button
              id="convert-button"
              type="button"
              class="cursor-pointer bg-sky-700 hover:bg-sky-900 text-brand-base px-4 py-3 rounded"
            >
              Convert
            </button>
          </div>
        </div>
        <div class="text-amber-500 h-10 mt-3">
          <div id="status-message" class="search-status p-2" aria-live="polite"></div>
        </div>
      </section>

      <section class="output-panel text-left bg-brand-base border rounded p-4">
        <p class="text-sm font-medium mb-2">Result</p>
        <div id="output" class="text-2xl font-semibold text-slate-800">-</div>
      </section>
    </div>
  `;
}

function updateStatus(
  root: HTMLElement,
  message: string,
  isError = false,
): void {
  const statusElement = root.querySelector<HTMLDivElement>("#status-message");
  if (!statusElement) return;
  statusElement.textContent = message;
  statusElement.style.color = isError ? "crimson" : "inherit";
}

function updateResult(root: HTMLElement, value: string): void {
  const outputElement = root.querySelector<HTMLDivElement>("#output");
  if (!outputElement) return;
  outputElement.textContent = value;
}

export function setupRomanConverter(root: HTMLElement): void {
  root.innerHTML = renderConverterContent();

  const numberInput = root.querySelector<HTMLInputElement>("#number-input");
  const convertButton =
    root.querySelector<HTMLButtonElement>("#convert-button");

  if (!numberInput || !convertButton) {
    throw new Error("Converter inputs not found");
  }

  function handleConvert(): void {
    if (!numberInput) return;

    const inputValue = numberInput.value.trim();

    if (inputValue === "") {
      updateStatus(root, "Please enter a valid number.", true);
      updateResult(root, "-");
      return;
    }

    const numericValue = Number(inputValue);
    if (!Number.isFinite(numericValue) || Number.isNaN(numericValue)) {
      updateStatus(root, "Please enter a valid number.", true);
      updateResult(root, "-");
      return;
    }

    if (numericValue < 1) {
      updateStatus(
        root,
        "Please enter a number greater than or equal to 1.",
        true,
      );
      updateResult(root, "-");
      return;
    }

    if (numericValue > 3999) {
      updateStatus(
        root,
        "Please enter a number less than or equal to 3999.",
        true,
      );
      updateResult(root, "-");
      return;
    }

    const roman = convertToRoman(Math.trunc(numericValue));
    updateResult(root, roman);
    updateStatus(root, "Conversion complete.");
    numberInput.value = "";
  }

  convertButton.addEventListener("click", handleConvert);
  numberInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      handleConvert();
    }
  });
}

document.getElementById('jbFilter').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      var list = [...document.querySelectorAll('div[data-testid="product-card-title"]')]
        .filter(div => div.textContent.includes("Ultra Pro")
          || div.textContent.includes("Toolkit")
          || div.textContent.includes("Charmander M2")
          || div.textContent.includes("microSD"));

      list.forEach( (it) => {
        it.closest(".ProductCard").remove()
      })
    },
    // args: [elementId]
  });

});

document.getElementById('kmartCheckoutFilter').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      var list = [...document.querySelectorAll('li[class*="BagItemstyled"]')]
        .filter(div => div.textContent.includes("Unavailable"))

      list.forEach( (it) => {
        it.remove()
      })
    },
    // args: [elementId]
  });

});

document.getElementById('kmartAvailable').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      const table = document.getElementsByClassName("MuiTable-root")[0]
      const rows = table.getElementsByTagName("tr");

      for (let row of rows) {
        const cells = row.getElementsByTagName("td");
        for (let cell of cells) {
          if (cell.textContent.includes('Out of Stock Online')
            || cell.textContent.includes('In Store Only')
            // || cell.textContent.includes('Black Bolt')
            // || cell.textContent.includes('White Flare')
            // || cell.textContent.includes('Unova')
          ) {
            row.style.display = "none";
            break; // No need to check other cells in this row
          }
        }
      }
    },
    // args: [elementId]
  });

});

document.getElementById('jbhifiMaxCart').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      async function selectLastOptionInAllSelects() {
        const selects = document.querySelectorAll('#quantity');

        for (const select of selects) {
          const lastIndex = select.options.length - 1;
          if (select.selectedIndex != lastIndex) {
            console.log(select.selectedIndex);
            select.selectedIndex = lastIndex;
            const event = new Event('change', { bubbles: true });
            select.dispatchEvent(event);
          }

        }
      }

      setInterval(() => {
        console.log('Checking your cart')
        selectLastOptionInAllSelects();
      }, 650)
    },
    // args: [elementId]
  });

})

document.getElementById('fbDisplayAllCommenters').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      let names = []
      console.log("NAMES:")
      document.querySelectorAll("div[role='article'][tabindex='-1']:not([aria-label*='Reply by James Barbosa']").forEach(it=> {
        let name = it.childNodes[1].querySelector('span').innerText;
        if (name != 'James Barbosa') {
          names.push(name)
        }


      });

      [...new Set(names)].forEach(it => {
        console.log(it)
      })

    },
    // args: [elementId]
  });

});




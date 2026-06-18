let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },

  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },

  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },

  hueRotate: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },

  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },

  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },

  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },

  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },

  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
};

const canvas = document.querySelector("#image-canvas");
const imageInput = document.querySelector("#image-input");
const canvasCtx = canvas.getContext("2d");
const resetBtn = document.querySelector("#reset-btn");
const downloadBtn = document.querySelector("#download-btn");
const presetsContainer = document.querySelector(".presets");

let file = null;
let image = null;

const filterContainer = document.querySelector(".filters");

function createFiltersElement(name, unit = "%", value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const input = document.createElement("input");
  input.type = "range";
  input.max = max;
  input.min = min;
  input.id = name;
  input.value = value;

  const p = document.createElement("p");
  p.innerText = name;

  div.appendChild(p);
  div.appendChild(input);

  input.addEventListener("input", (event) => {
    filters[name].value = input.value;
    applyFilters();
  });

  return div;
}
function createFilters() {
  Object.keys(filters).forEach((key) => {
    const filterElement = createFiltersElement(
      key,
      filters[key].unit,
      filters[key].value,
      filters[key].min,
      filters[key].max,
      filters[key],
    );

    filterContainer.appendChild(filterElement);
  });
}
createFilters();

imageInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  const placeholder = document.querySelector(".placeholder");
  canvas.style.display = "block";
  placeholder.style.display = "none";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    image = img;
    canvas.width = img.width;
    canvas.height = img.height;
    canvasCtx.drawImage(img, 0, 0);
  };
});

function applyFilters() {
  canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
  canvasCtx.filter = `
  brightness(${filters.brightness.value}${filters.brightness.unit})
  contrast(${filters.contrast.value}${filters.contrast.unit})
  saturate(${filters.saturation.value}${filters.saturation.unit})
  hue-rotate(${filters.hueRotate.value}${filters.hueRotate.unit})
  blur(${filters.blur.value}${filters.blur.unit})
  grayscale(${filters.grayscale.value}${filters.grayscale.unit})
  sepia(${filters.sepia.value}${filters.sepia.unit})
  invert(${filters.invert.value}${filters.invert.unit})
  opacity(${filters.opacity.value}${filters.opacity.unit})
`.trim();
  canvasCtx.drawImage(image, 0, 0);
}

resetBtn.addEventListener("click", () => {
  filters = {
    brightness: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },

    contrast: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },

    saturation: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },

    hueRotate: {
      value: 0,
      min: 0,
      max: 360,
      unit: "deg",
    },

    blur: {
      value: 0,
      min: 0,
      max: 20,
      unit: "px",
    },

    grayscale: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },

    sepia: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },

    invert: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },

    opacity: {
      value: 100,
      min: 0,
      max: 100,
      unit: "%",
    },
  };
  applyFilters();
  filterContainer.innerHTML = "";
  createFilters();
});

downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "edited-image.jpg";
  link.href = canvas.toDataURL();
  link.click();
});

const presets = {
  normal: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotate: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    invert: 0,
    opacity: 100,
  },

  vintage: {
    brightness: 110,
    contrast: 90,
    saturation: 80,
    hueRotate: 10,
    blur: 0,
    grayscale: 10,
    sepia: 60,
    invert: 0,
    opacity: 100,
  },

  drama: {
    brightness: 90,
    contrast: 160,
    saturation: 120,
    hueRotate: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    invert: 0,
    opacity: 100,
  },

  cyberpunk: {
    brightness: 110,
    contrast: 140,
    saturation: 180,
    hueRotate: 270,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    invert: 0,
    opacity: 100,
  },

  noir: {
    brightness: 100,
    contrast: 140,
    saturation: 0,
    hueRotate: 0,
    blur: 0,
    grayscale: 100,
    sepia: 0,
    invert: 0,
    opacity: 100,
  },

  warm: {
    brightness: 105,
    contrast: 110,
    saturation: 120,
    hueRotate: 15,
    blur: 0,
    grayscale: 0,
    sepia: 20,
    invert: 0,
    opacity: 100,
  },

  cool: {
    brightness: 100,
    contrast: 110,
    saturation: 110,
    hueRotate: 180,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    invert: 0,
    opacity: 100,
  },

  dreamy: {
    brightness: 115,
    contrast: 90,
    saturation: 120,
    hueRotate: 0,
    blur: 3,
    grayscale: 0,
    sepia: 10,
    invert: 0,
    opacity: 100,
  },

  faded: {
    brightness: 110,
    contrast: 80,
    saturation: 70,
    hueRotate: 0,
    blur: 0,
    grayscale: 15,
    sepia: 20,
    invert: 0,
    opacity: 100,
  },

  neon: {
    brightness: 120,
    contrast: 170,
    saturation: 200,
    hueRotate: 220,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    invert: 0,
    opacity: 100,
  },

  horror: {
    brightness: 70,
    contrast: 180,
    saturation: 50,
    hueRotate: 120,
    blur: 1,
    grayscale: 20,
    sepia: 0,
    invert: 0,
    opacity: 100,
  },

  retro: {
    brightness: 105,
    contrast: 95,
    saturation: 90,
    hueRotate: 20,
    blur: 0,
    grayscale: 5,
    sepia: 40,
    invert: 0,
    opacity: 100,
  },
};

Object.keys(presets).forEach((presetsName)=> {
  const presetButton = document.createElement("button")
  presetButton.classList.add("btn")
  presetButton.innerHTML = presetsName  
  presetsContainer.appendChild(presetButton)
  
  presetButton.addEventListener("click",()=> {
    const preset = presets[presetsName]
    
    Object.keys(preset).forEach((filterName)=>{
     filters[filterName].value = preset[filterName]
    })
    applyFilters()
    filterContainer.innerHTML = "";
    createFilters()
  })
})
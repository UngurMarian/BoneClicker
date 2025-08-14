  const clickElement = document.getElementById("clickElement");
  const counters = document.getElementById("counters");

  const bottomBar = document.getElementById("bottomBar");

  const save = document.getElementById("saveButton");
  const reset = document.getElementById("resetButton");
  const settings = document.getElementById("settings");

  const settingsMenu = document.getElementById("settingsMenu");
  const closeSettings = document.getElementById("closeSettings");
  const volumeSlider = document.getElementById("volumeSlider");
  if (volumeSlider) {
  volumeSlider.addEventListener("input", (e) => {
    gameVolume = parseFloat(e.target.value);
  });
  }
  let gameVolume = 1;

  const bonesCounter = document.getElementById("bonesCounter");

  let count = 0;

  const skeletonCounter = document.getElementById("skeletonCounter");
  const upgrade1 = document.getElementById("upgrade1");
  const skeletonCostDisplay = document.getElementById("skeletonCost");

  let skeletons = 0;
  let skeletonCost = 10;

  const zombieCounter = document.getElementById("ZombieCounter");
  const upgrade2 = document.getElementById("upgrade2");
  const zombieCostDisplay = document.getElementById("ZombieCost");

  let zombies = 0;
  let zombieCost = 30;

  const ghoulCounter = document.getElementById("GhoulCounter");
  const upgrade3 = document.getElementById("upgrade3");
  const ghoulCostDisplay = document.getElementById("GhoulCost");

  let ghouls = 0;
  let ghoulCost = 90;

  const deathKnightCounter = document.getElementById("DeathKnightCounter");
  const upgrade4 = document.getElementById("upgrade4");
  const deathKnightCostDisplay = document.getElementById("DeathKnightCost");

  let deathKnights = 0;
  let deathKnightCost = 270;
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function saveGame() {
  const gameData = {
    count,
    skeletons,
    skeletonCost,
    zombies,
    zombieCost,
    ghouls,
    ghoulCost,
    deathKnights,
    deathKnightCost
  };
  localStorage.setItem("clickerSave", JSON.stringify(gameData));
}

function loadGame() {
  const saved = localStorage.getItem("clickerSave");
  if (saved) {
    const gameData = JSON.parse(saved);
    count = gameData.count;
    skeletons = gameData.skeletons;
    skeletonCost = gameData.skeletonCost;
    zombies = gameData.zombies;
    zombieCost = gameData.zombieCost;
    ghouls = gameData.ghouls;
    ghoulCost = gameData.ghoulCost;
    deathKnights = gameData.deathKnights || 0;
    deathKnightCost = gameData.deathKnightCost || 270;

    if (bonesCounter) bonesCounter.innerText = `Bones: ${formatBones(count)}`;
    if (skeletonCounter) skeletonCounter.innerText = `Skeletons: ${skeletons}`;
    if (skeletonCostDisplay) skeletonCostDisplay.innerText = `Cost: ${skeletonCost}`;
    if (zombieCounter) zombieCounter.innerText = `Zombies: ${zombies}`;
    if (zombieCostDisplay) zombieCostDisplay.innerText = `Cost: ${zombieCost}`;
    if (ghoulCounter) ghoulCounter.innerText = `Ghouls: ${ghouls}`;
    if (ghoulCostDisplay) ghoulCostDisplay.innerText = `Cost: ${ghoulCost}`;
    if (deathKnightCounter) deathKnightCounter.innerText = `Death Knights: ${deathKnights}`;
    if (deathKnightCostDisplay) deathKnightCostDisplay.innerText = `Cost: ${deathKnightCost}`;
  }
}

save.addEventListener("click", () => {
    saveGame();
    alert("Game saved!");
    playSound();
});



setInterval(() => {
    saveGame();
    console.log("Game auto-saved")}, 15000);

 loadGame();
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////// Initialize the counters

  function formatBones(count) {
  if (count >= 1000000000000000000000000000) return (count / 1000000000000000000000000000).toFixed(1).replace(/\.0$/, "") + "N";
  if (count >= 1000000000000000000000000) return (count / 1000000000000000000000000).toFixed(1).replace(/\.0$/, "") + "Oc";
  if (count >= 1000000000000000000000) return (count / 1000000000000000000000).toFixed(1).replace(/\.0$/, "") + "Sp";
  if (count >= 1000000000000000000) return (count / 1000000000000000000).toFixed(1).replace(/\.0$/, "") + "Sx";
  if (count >= 1000000000000000) return (count / 1000000000000000).toFixed(1).replace(/\.0$/, "") + "Q";
  if (count >= 1000000000000) return (count / 1000000000000).toFixed(1).replace(/\.0$/, "") + "T";
  if (count >= 1000000000) return (count / 1000000000).toFixed(1).replace(/\.0$/, "") + "B";
  if (count >= 1000000) return (count / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  if (count >= 1000) return (count / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return count;
}
///////////////////////////////////////////////
function playSound() {
  const clickSound = new Audio("SoundEffects/mouse-click.wav");
  clickSound.volume = gameVolume;
  clickSound.play();
}
// Update all bonesCounter.innerText assignments:
bonesCounter.innerText = `Bones: ${formatBones(count)}`;

// Example usage in click handler:
clickElement.addEventListener("click", (e) => {
  count += 1;
  updateBonesCounter();
  playSound();
  // Create the +1 element
  const plusOne = document.createElement("span");
  plusOne.innerText = "+1";
  plusOne.className = "plus-one";

  // Position it at the mouse click (relative to .center-area)
  const parentRect = clickElement.parentElement.getBoundingClientRect();
  plusOne.style.left = (e.clientX - parentRect.left) + "px";
  plusOne.style.top = (e.clientY - parentRect.top) + "px";

  // Add to the .center-area container
  clickElement.parentElement.appendChild(plusOne);

  // Animate and remove after animation
  setTimeout(() => {
    plusOne.style.transform = "translateY(-40px)";
    plusOne.style.opacity = "0";
  }, 10);
  setTimeout(() => {
    plusOne.remove();
  }, 800);
});

function updateBonesCounter() {
  bonesCounter.innerText = `Bones: ${formatBones(count)}`;
}



///////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////// Skeleton upgrade

  upgrade1.addEventListener("click", () => {
    if (count >= skeletonCost) {
        count -= skeletonCost;
        updateBonesCounter();
        skeletons += 1;
        skeletonCounter.innerText = `Skeletons: ${skeletons}`;
        skeletonCost = Math.round(skeletonCost * 1.07);
        skeletonCostDisplay.innerText = `Cost: ${skeletonCost}`;
        playSound();
    } else {
        upgrade1.style.backgroundColor = "red";
        setTimeout(() => {
            upgrade1.style.backgroundColor = "";
        }, 200);
    }
  });

///////////////////////////////////////////// Zombie upgrade
  upgrade2.addEventListener("click", () => {
    if (count >= zombieCost) {
        count -= zombieCost;
        updateBonesCounter();
        zombies += 1;
        zombieCounter.innerText = `Zombies: ${zombies}`;
        zombieCost = Math.round(zombieCost * 1.08);
        zombieCostDisplay.innerText = `Cost: ${zombieCost}`;
        playSound();
    } else {
        upgrade2.style.backgroundColor = "red";
        setTimeout(() => {
            upgrade2.style.backgroundColor = "";
        }, 200);
    }
  });

///////////////////////////////////////////// Ghoul upgrade

  upgrade3.addEventListener("click", () => {
    if (count >= ghoulCost) {
        count -= ghoulCost;
        updateBonesCounter();
        ghouls += 1;
        ghoulCounter.innerText = `Ghouls: ${ghouls}`;
        ghoulCost = Math.round(ghoulCost * 1.09);
        ghoulCostDisplay.innerText = `Cost: ${ghoulCost}`;
        playSound();
    } else {
        upgrade3.style.backgroundColor = "red";
        setTimeout(() => {
            upgrade3.style.backgroundColor = "";
        }, 200);
    }
  });

///////////////////////////////////////////// Death Knight upgrade
  upgrade4.addEventListener("click", () => {
    if (count >= deathKnightCost) {
        count -= deathKnightCost;
        updateBonesCounter();
        deathKnights += 1;
        deathKnightCounter.innerText = `Death Knights: ${deathKnights}`;
        deathKnightCost = Math.round(deathKnightCost * 1.10);
        deathKnightCostDisplay.innerText = `Cost: ${deathKnightCost}`;
        playSound();
    } else {
        upgrade4.style.backgroundColor = "red";
        setTimeout(() => {
            upgrade4.style.backgroundColor = "";
        }, 200);
    }
});

    setInterval(() => {
        if (skeletons > 0) {
            count += skeletons;
updateBonesCounter();
        }
    }, 1000);

    setInterval(() => {
        if (zombies > 0) {
            count += zombies * 3;
updateBonesCounter();
        }
    }, 1000);

    setInterval(() => {
        if (ghouls > 0) {
            count += ghouls * 9;
updateBonesCounter();
        }
    }, 1000);

    setInterval(() => {
    if (deathKnights > 0) {
        count += deathKnights * 27; // Adjust value as desired
        updateBonesCounter();
    }
}, 1000);

reset.addEventListener("click", () => {
    localStorage.removeItem("clickerSave");
     count = 0;
    skeletons = 0;
    skeletonCost = 10;
    zombies = 0;
    zombieCost = 30;
    ghouls = 0;
    ghoulCost = 90;
    deathKnights = 0;
    deathKnightCost = 270;
    
    updateBonesCounter();
    skeletonCounter.innerText = `Skeletons: ${skeletons}`;
    skeletonCostDisplay.innerText = `Cost: ${skeletonCost}`;
    zombieCounter.innerText = `Zombies: ${zombies}`;
    zombieCostDisplay.innerText = `Cost: ${zombieCost}`;
    ghoulCounter.innerText = `Ghouls: ${ghouls}`;
    ghoulCostDisplay.innerText = `Cost: ${ghoulCost}`;
    deathKnightCounter.innerText = `Death Knights: ${deathKnights}`;
    deathKnightCostDisplay.innerText = `Cost: ${deathKnightCost}`;
    playSound();
  });

  settings.addEventListener("click", () => {
  settingsMenu.style.display = "flex";
  playSound();
});

closeSettings.addEventListener("click", () => {
  settingsMenu.style.display = "none";
});

settingsMenu.addEventListener("click", (e) => {
  if (e.target === settingsMenu) {
    settingsMenu.style.display = "none";
  }
});
const player = document.querySelector('.player');
const world = document.querySelector('.world');
const game = document.querySelector('.game');

// Background Gradient Color Presets
const gradients = [
    'linear-gradient(#ff7e5f, #feb47b)', // Sunset Peach
    'linear-gradient(#6a11cb, #2575fc)', // Purple Blue
    'linear-gradient(#00b09b, #96c93d)', // Emerald Green
    'linear-gradient(#f857a6, #ff5858)', // Coral Red
    'linear-gradient(#141e30, #243b55)', // Dark Night Sky
    'linear-gradient(#5c94fc, #87ceeb)'  // Classic Sky Blue
];
let gradientIndex = 0;

function changeBackgroundGradient() {
    gradientIndex = (gradientIndex + 1) % gradients.length;
    game.style.background = gradients[gradientIndex];
}

// Mario Position & Velocity
let marioX = 50;
let marioY = 70; // 70px is ground level
let velocityY = 0;
let isGrounded = true;

// Key States
const keys = {
    left: false,
    right: false
};

// Define Obstacles (Pipes & Blocks)
const obstacles = [
    // Question blocks & Bricks (bottom: 180px, height: 40px, top: 220px)
    { left: 300, right: 340, bottom: 180, top: 220, isQuestion: true, hit: false }, // q1
    { left: 410, right: 450, bottom: 180, top: 220, isQuestion: false },             // b1
    { left: 450, right: 490, bottom: 180, top: 220, isQuestion: true, hit: false }, // q2
    { left: 490, right: 530, bottom: 180, top: 220, isQuestion: false },             // b2
    { left: 550, right: 590, bottom: 180, top: 220, isQuestion: true, hit: false }, // q3

    // Pipes (bottom: 70px, width: 60px)
    { left: 700, right: 760, bottom: 70, top: 150 }, // pipe1
    { left: 950, right: 1010, bottom: 70, top: 180 }, // pipe2
    { left: 1300, right: 1360, bottom: 70, top: 210 } // pipe3
];

// Event Listeners for Controls
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keys.right = true;
    }
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keys.left = true;
    }
    if ((e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') && isGrounded) {
        velocityY = 10;
        isGrounded = false;
    }
});

document.addEventListener('keyup', function(e) {
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keys.right = false;
    }
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keys.left = false;
    }
});

// Main Game Loop
function gameLoop() {
    const marioWidth = 40;
    const marioHeight = 50;
    const moveSpeed = 2.5; // Comfortable, realistic walking speed

    // 1. Horizontal Movement
    if (keys.right) {
        marioX += moveSpeed;
        player.style.transform = 'scaleX(1)';
    }
    if (keys.left) {
        marioX -= moveSpeed;
        if (marioX < 0) marioX = 0;
        player.style.transform = 'scaleX(-1)';
    }

    // Horizontal Collision with Obstacles
    obstacles.forEach(obs => {
        if (marioY < obs.top && marioY + marioHeight > obs.bottom) {
            // Walking Right into obstacle
            if (keys.right && marioX + marioWidth > obs.left && marioX < obs.left) {
                marioX = obs.left - marioWidth;
            }
            // Walking Left into obstacle
            if (keys.left && marioX < obs.right && marioX + marioWidth > obs.right) {
                marioX = obs.right;
            }
        }
    });

    // 2. Vertical Movement & Gravity
    velocityY -= 0.5; // Gravity
    marioY += velocityY;

    let currentGround = 70; // Base ground height

    // Check Landing on Top of Obstacles & Hitting Bottom
    obstacles.forEach(obs => {
        if (marioX + marioWidth > obs.left && marioX < obs.right) {
            // Landing on top of obstacle
            if (marioY <= obs.top && (marioY - velocityY) >= obs.top) {
                currentGround = Math.max(currentGround, obs.top);
                if (obs.isQuestion && !obs.hit) {
                    obs.hit = true;
                    changeBackgroundGradient();
                }
            }
            // Hitting bottom of obstacle
            else if (velocityY > 0 && marioY + marioHeight >= obs.bottom && (marioY - velocityY) + marioHeight <= obs.bottom) {
                marioY = obs.bottom - marioHeight;
                velocityY = 0;

                if (obs.isQuestion) {
                    changeBackgroundGradient();
                }
            }
        }
    });

    // Land on ground or obstacle top
    if (marioY <= currentGround) {
        marioY = currentGround;
        velocityY = 0;
        isGrounded = true;
    }

    // Reset block hit status when Mario moves away
    obstacles.forEach(obs => {
        if (obs.isQuestion) {
            if (marioX + marioWidth < obs.left || marioX > obs.right) {
                obs.hit = false;
            }
        }
    });

    // 3. Update Mario Element Position
    player.style.left = marioX + 'px';
    player.style.bottom = marioY + 'px';

    // 4. Background Rolling / Camera Scrolling
    let cameraX = marioX - 300;
    if (cameraX < 0) cameraX = 0;
    if (cameraX > 3000) cameraX = 3000;

    world.style.left = -cameraX + 'px';

    requestAnimationFrame(gameLoop);
}

// Start Game Loop
gameLoop();

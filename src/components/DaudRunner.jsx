import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useCallback, useState } from 'react'
import { Zap, AlertCircle } from 'lucide-react'

const DaudRunner = () => {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const [score, setScore] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [highScore, setHighScore] = useState(0)
  const [speed, setSpeed] = useState(2)
  const [isTired, setIsTired] = useState(false)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const gameState = useRef({
    animationFrame: 0,
    player: { x: 100, y: 0, width: 40, height: 50, speedY: 0, onGround: true },
    obstacles: [],
    spawnTimer: 0,
    gameSpeed: 2,
    lastTirednessTime: Date.now(),
    isTired: false,
    tirednessDuration: 0,
    gravity: 0.7,
    jumpPower: -18,
    tiredJumpPower: -12,
    tiredGravity: 0.3
  })

  // Draw running man (side view)
  const drawRunner = useCallback((ctx, x, y, frame, isJumping) => {
    ctx.save()
    ctx.translate(x, y)

    const cycle = Math.floor(frame / 8) % 4
    const scale = isJumping ? 1.1 : 1

    // Body color (orange)
    ctx.fillStyle = '#FF6B35'
    ctx.strokeStyle = '#000'
    ctx.lineWidth = 2

    // Head
    ctx.beginPath()
    ctx.arc(20, 10, 10, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()

    // Torso
    ctx.fillRect(15, 20, 10, 20)

    // Arms (animated)
    if (!isJumping) {
      const armAngle1 = cycle === 0 || cycle === 2 ? -Math.PI / 4 : Math.PI / 4
      const armAngle2 = cycle === 0 || cycle === 2 ? Math.PI / 4 : -Math.PI / 4

      // Left arm
      ctx.save()
      ctx.translate(15, 25)
      ctx.rotate(armAngle1)
      ctx.fillRect(0, 0, 3, 12)
      ctx.restore()

      // Right arm
      ctx.save()
      ctx.translate(25, 25)
      ctx.rotate(armAngle2)
      ctx.fillRect(0, 0, 3, 12)
      ctx.restore()
    } else {
      // Arms up when jumping
      ctx.save()
      ctx.translate(15, 25)
      ctx.rotate(-Math.PI / 3)
      ctx.fillRect(0, 0, 3, 12)
      ctx.restore()

      ctx.save()
      ctx.translate(25, 25)
      ctx.rotate(Math.PI / 3)
      ctx.fillRect(0, 0, 3, 12)
      ctx.restore()
    }

    // Legs (animated)
    if (!isJumping) {
      const legOffset1 = cycle === 0 || cycle === 1 ? 0 : 3
      const legOffset2 = cycle === 0 || cycle === 1 ? 3 : 0

      // Left leg
      ctx.fillRect(16 + legOffset1, 38, 4, 12)
      // Right leg
      ctx.fillRect(20 + legOffset2, 38, 4, 12)

      // Feet
      ctx.fillStyle = '#000'
      ctx.fillRect(16 + legOffset1, 48, 4, 3)
      ctx.fillRect(20 + legOffset2, 48, 4, 3)
    } else {
      // Legs together when jumping
      ctx.fillRect(18, 38, 4, 12)
      ctx.fillRect(22, 38, 4, 12)
      ctx.fillStyle = '#000'
      ctx.fillRect(18, 48, 4, 3)
      ctx.fillRect(22, 48, 4, 3)
    }

    ctx.restore()
  }, [])

  // Draw obstacle
  const drawObstacle = useCallback((ctx, obstacle) => {
    ctx.fillStyle = '#666'
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 2
    
    // Draw as a block/barrier
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height)
    ctx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height)
    
    // Add some detail
    ctx.fillStyle = '#444'
    ctx.fillRect(obstacle.x + 2, obstacle.y + 2, obstacle.width - 4, obstacle.height - 4)
  }, [])

  // Draw background
  const drawBackground = useCallback((ctx, canvas, offset) => {
    // Sky gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
    gradient.addColorStop(0, '#1a1a2e')
    gradient.addColorStop(1, '#0a0a0a')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Ground
    ctx.fillStyle = '#2a2a2a'
    ctx.fillRect(0, canvas.height - 30, canvas.width, 30)

    // Ground line
    ctx.strokeStyle = '#FF6B35'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(0, canvas.height - 30)
    ctx.lineTo(canvas.width, canvas.height - 30)
    ctx.stroke()

    // Road markings (moving)
    ctx.setLineDash([30, 30])
    ctx.lineDashOffset = -offset % 60
    ctx.beginPath()
    ctx.moveTo(0, canvas.height - 15)
    ctx.lineTo(canvas.width, canvas.height - 15)
    ctx.stroke()
    ctx.setLineDash([])
  }, [])

  const checkCollision = useCallback((rect1, rect2) => {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y
  }, [])

  const handleJump = useCallback(() => {
    if (!gameStarted || gameOver) return
    
    const player = gameState.current.player
    const state = gameState.current
    if (player.onGround) {
      // When tired, use lower jump power for a long, flat jump
      const jumpPower = state.isTired ? state.tiredJumpPower : state.jumpPower
      player.speedY = jumpPower
      player.onGround = false
    }
  }, [gameStarted, gameOver])

  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const state = gameState.current

    state.animationFrame++

    // Update game speed (increases over time)
    if (!state.isTired) {
      state.gameSpeed += 0.002
      setSpeed(state.gameSpeed.toFixed(1))
    } else {
      // Slow down when tired
      state.gameSpeed = Math.max(1, state.gameSpeed * 0.95)
      setSpeed(state.gameSpeed.toFixed(1))
    }

    // Random tiredness
    const now = Date.now()
    if (!state.isTired && now - state.lastTirednessTime > 3000 + Math.random() * 5000) {
      state.isTired = true
      state.tirednessDuration = 2000 + Math.random() * 3000
      state.lastTirednessTime = now
      setIsTired(true)
    }

    if (state.isTired && now - state.lastTirednessTime > state.tirednessDuration) {
      state.isTired = false
      state.lastTirednessTime = now
      setIsTired(false)
    }

    // Draw background
    drawBackground(ctx, canvas, state.animationFrame * state.gameSpeed)

    // Update player
    const player = state.player
    // When tired and jumping, use much lower gravity for a long, flat jump
    const currentGravity = (state.isTired && !player.onGround) ? state.tiredGravity : state.gravity
    player.speedY += currentGravity
    player.y += player.speedY

    // Ground collision
    const groundY = canvas.height - 30 - player.height
    if (player.y >= groundY) {
      player.y = groundY
      player.speedY = 0
      player.onGround = true
    }

    // Draw player
    drawRunner(ctx, player.x, player.y, state.animationFrame, !player.onGround)

    // Spawn obstacles
    state.spawnTimer++
    const spawnRate = Math.max(60, 120 - state.gameSpeed * 5) // Faster speed = more obstacles
    if (state.spawnTimer > spawnRate) {
      state.obstacles.push({
        x: canvas.width,
        y: canvas.height - 30 - 40,
        width: 30,
        height: 40
      })
      state.spawnTimer = 0
    }

    // Update and draw obstacles
    state.obstacles = state.obstacles.filter(obstacle => {
      obstacle.x -= state.gameSpeed
      drawObstacle(ctx, obstacle)
      
      // Check collision
      if (checkCollision(player, obstacle)) {
        setGameOver(true)
        setGameStarted(false)
        if (score > highScore) {
          setHighScore(score)
        }
        return false
      }
      
      return obstacle.x + obstacle.width > 0
    })

    // Update score
    setScore(prev => prev + Math.floor(state.gameSpeed))

    // Draw tiredness overlay
    if (state.isTired) {
      ctx.fillStyle = 'rgba(255, 0, 0, 0.2)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 32px Inter'
      ctx.textAlign = 'center'
      ctx.fillText('TIRED!', canvas.width / 2, 60)
    }

    if (gameStarted && !gameOver) {
      animationRef.current = requestAnimationFrame(gameLoop)
    }
  }, [drawRunner, drawObstacle, drawBackground, checkCollision, gameStarted, gameOver, score, highScore])

  const startGame = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    gameState.current = {
      animationFrame: 0,
      player: { x: 100, y: canvas.height - 30 - 50, width: 40, height: 50, speedY: 0, onGround: true },
      obstacles: [],
      spawnTimer: 0,
      gameSpeed: 2,
      lastTirednessTime: Date.now(),
      isTired: false,
      tirednessDuration: 0,
      gravity: 0.7,
      jumpPower: -18,
      tiredJumpPower: -12,
      tiredGravity: 0.3
    }
    setScore(0)
    setSpeed(2)
    setIsTired(false)
    setGameOver(false)
    setGameStarted(true)
    gameLoop()
  }, [gameLoop])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    canvas.width = Math.min(800, window.innerWidth - 32)
    canvas.height = 300

    const handleKeyPress = (e) => {
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault()
        if (!gameStarted) {
          startGame()
        } else {
          handleJump()
        }
      }
    }

    const handleClick = () => {
      if (!gameStarted) {
        startGame()
      } else {
        handleJump()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    canvas.addEventListener('click', handleClick)

    return () => {
      window.removeEventListener('keydown', handleKeyPress)
      canvas.removeEventListener('click', handleClick)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [gameStarted, startGame, handleJump])

  useEffect(() => {
    if (gameStarted && !gameOver) {
      animationRef.current = requestAnimationFrame(gameLoop)
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [gameStarted, gameOver, gameLoop])

  return (
    <section ref={sectionRef} className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gradient-orange">Daud Runner</span>
          </h2>
          <p className="text-gray-400 text-lg sm:text-xl mb-8">
            Tap or press SPACE to jump over obstacles! Speed increases over time. Watch out for random tiredness!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="card-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg"
        >
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-daudOrange" />
                <span className="text-black font-bold text-lg">Score: {score}</span>
              </div>
              {gameStarted && (
                <div className="flex items-center gap-2">
                  <span className="text-black font-bold text-lg">
                    Speed: {speed}x
                    {isTired && (
                      <span className="text-red-500 ml-2 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        TIRED!
                      </span>
                    )}
                  </span>
                </div>
              )}
            </div>
            {highScore > 0 && (
              <span className="text-gray-600 text-sm">High Score: {highScore}</span>
            )}
          </div>

          <div className="relative">
            <canvas
              ref={canvasRef}
              className="w-full rounded-lg bg-[#0a0a0a] border-2 border-gray-300 cursor-pointer"
              style={{ maxWidth: '100%', height: 'auto' }}
            />
            
            {!gameStarted && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                <div className="text-center">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
                    {gameOver ? 'Game Over!' : 'Ready to Run?'}
                  </h3>
                  <button
                    onClick={startGame}
                    className="px-6 py-3 text-white font-bold rounded-lg hover:scale-105 transition-transform shadow-lg"
                    style={{
                      background: 'linear-gradient(to right, #FF6B35, #FF8C61)'
                    }}
                  >
                    {gameOver ? 'Play Again' : 'Start Game'}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 text-center text-sm text-gray-600">
            <p>💡 Tap or press SPACE to jump over obstacles</p>
            <p className="mt-1">⚡ Speed increases over time • ⚠️ Random tiredness slows you down</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default DaudRunner

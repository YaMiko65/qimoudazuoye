<template>
  <div class="canvas-wrapper">
    <canvas ref="canvasRef" class="tech-canvas"></canvas>
    <div class="canvas-overlay">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
let animationId = null

onMounted(() => {
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')
  
  const resizeCanvas = () => {
    canvas.width = canvas.parentElement.clientWidth
    canvas.height = canvas.parentElement.clientHeight
  }
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)

  // 炫酷的动态数字矩阵/粒子流线条动效
  const dots = Array.from({ length: 40 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 1.5,
    vy: (Math.random() - 0.5) * 1.5,
    radius: Math.random() * 3 + 1
  }))

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = 'rgba(0, 78, 159, 0.08)'
    ctx.strokeStyle = 'rgba(0, 78, 159, 0.05)'
    
    dots.forEach((dot, index) => {
      dot.x += dot.vx
      dot.y += dot.vy

      if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1
      if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1

      ctx.beginPath()
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
      ctx.fill()

      for (let j = index + 1; j < dots.length; j++) {
        const target = dots[j]
        const dist = Math.hypot(dot.x - target.x, dot.y - target.y)
        if (dist < 120) {
          ctx.beginPath()
          ctx.moveTo(dot.x, dot.y)
          ctx.lineTo(target.x, target.y)
          ctx.stroke()
        }
      }
    })
    animationId = requestAnimationFrame(draw)
  }
  draw()
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('resize', null)
})
</script>

<style scoped>
.canvas-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  background: #f9fbfd;
  overflow: hidden;
}
.tech-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}
.canvas-overlay {
  position: relative;
  z-index: 2;
  height: 100%;
}
</style>
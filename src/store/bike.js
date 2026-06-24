import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBikeStore = defineStore('bike', () => {
  const categories = ref(['全部车系', 'ON-ROAD 公路车', 'X-ROAD 碎石车', 'OFF-ROAD 山地车'])
  
  const bikeList = ref([
    { id: 1, name: 'TCR Advanced Pro 0', category: 'ON-ROAD 公路车', series: '竞赛公路', price: 35800, isNew: true, summary: '传奇的公路爬坡图腾，全面优化的空气动力学管型，集极致刚性与轻量于一身。', image: '/images/TCR Advanced Pro.jpg' },
    { id: 2, name: 'Propel Advanced SL 1', category: 'ON-ROAD 公路车', series: '空气动力', price: 68000, isNew: true, summary: '冲刺终点线的绝对利器，经过风洞雕琢的专属截面，极致减少阻力。', image: '/images/Propel Advanced.jpg' },
    { id: 3, name: 'Revolt Advanced 2', category: 'X-ROAD 碎石车', series: 'Gravel', price: 16800, isNew: false, summary: '随心所欲，全地形畅行。搭载D-Fuse吸震座垫与可调式轴距片。', image: '/images/Revolt Advanced Pro.jpg' },
    { id: 4, name: 'Anthem Advanced Pro 29', category: 'OFF-ROAD 山地车', series: 'XC山地', price: 42800, isNew: false, summary: '为赛道竞速重新打造的全新悬吊系统，提供更高效的踩踏动能。', image: '/images/Anthem Advanced Pro.png' }
  ])

  return { categories, bikeList }
})
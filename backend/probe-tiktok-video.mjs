import axios from 'axios'
import dotenv from 'dotenv'
dotenv.config()

const url = 'https://v16-webapp-prime.tiktok.com/video/tos/alisg/tos-alisg-pve-0037/oY1ELx91IfvCUsUBNTKDfBBV7OAFQ77gFxtqES/?a=1988&bti=ODszNWYuMDE6&&bt=563&ft=-Csk_mauPD12NYwYGn-Uxd4vbY6e3wv25AcAp&mime_type=video_mp4&rc=NWc5aDc6PDVpNDM1O2c0NUBpamdpbnE5cm11PDMzODgzNEAzYl40YGNeX2MxLzFiMGIxYSMtbmVzMmRrcTZhLS1kLzFzcw%3D%3D&expire=1785411956&l=20260728194429FDB964F7EA06061110C3&ply_type=2&policy=2&signature=b48d49e06eaefe0deda793032641d2f4&tk=tt_chain_token&btag=e00090000'

async function test(fetchHeaders) {
  try {
    const response = await axios.get(url, {
      headers: fetchHeaders,
      responseType: 'stream',
      timeout: 20000,
      maxRedirects: 5,
      validateStatus: () => true,
    })
    console.log('status', response.status)
    console.log('content-type', response.headers['content-type'])
    console.log('content-length', response.headers['content-length'])
  } catch (err) {
    console.error('error', err.message)
  }
}

console.log('--- simple headers ---')
await test({
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Accept': '*/*',
  'Referer': 'https://www.tiktok.com/',
  'Accept-Language': 'en-US,en;q=0.9',
})

console.log('\n--- full browser-style headers ---')
await test({
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Accept': '*/*',
  'Referer': 'https://www.tiktok.com/',
  'Accept-Language': 'en-US,en;q=0.9',
  'Origin': 'https://www.tiktok.com',
  'Connection': 'keep-alive',
  'Sec-Fetch-Site': 'same-site',
  'Sec-Fetch-Mode': 'navigate',
  'Sec-Fetch-Dest': 'video',
})

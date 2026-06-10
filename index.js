const axios = require('axios');
const COUPON_URL = 'https://paykstrt.com/24810/162974';

async function checkDeal() {
  try {
    const res = await axios.head(COUPON_URL, { timeout: 10000 });
    console.log(`Deal page status: ${res.status}`);
    if (res.headers.location) console.log(`Redirect: ${res.headers.location}`);
  } catch {
    console.log('Deal page check skipped (network).');
  }
}

checkDeal();

console.log('\n--- AvatarBuilder API Simulation ---');
console.log('Use cases: AI avatar creation, talking-head videos, marketing content');
if (process.env.AVATARBUILDER_API_KEY) {
  console.log('API key detected. Ready for avatar generation.');
} else {
  console.log('Set AVATARBUILDER_API_KEY env var to enable live API calls.');
}

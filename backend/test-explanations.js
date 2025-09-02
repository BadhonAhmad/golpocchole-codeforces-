const API_BASE = 'http://localhost:5000/api';

// Test data for creating an explanation
const testExplanation = {
  problemId: 'CF-1234A',
  problemName: 'Two Sum Problem',
  title: 'সহজ পদ্ধতিতে Two Sum সমাধান',
  content: `এই সমস্যাটি একটি ক্লাসিক প্রোগ্রামিং সমস্যা। আমাদের একটি array থেকে দুইটি সংখ্যা খুঁজে বের করতে হবে যাদের যোগফল একটি নির্দিষ্ট সংখ্যার সমান।

## সমস্যা বিশ্লেষণ:
1. Array: [2, 7, 11, 15]
2. Target: 9
3. Output: [0, 1] (কারণ nums[0] + nums[1] = 2 + 7 = 9)

## সমাধানের পদ্ধতি:
আমরা Hash Map ব্যবহার করে O(n) time complexity-তে সমাধান করতে পারি।

## ধাপসমূহ:
1. একটি HashMap তৈরি করি
2. Array-র প্রতিটি element এর জন্য:
   - complement = target - current_element
   - HashMap এ complement আছে কিনা চেক করি
   - থাকলে index return করি
   - না থাকলে current element টি HashMap এ store করি`,
  code: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> mp;
    
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        
        if (mp.find(complement) != mp.end()) {
            return {mp[complement], i};
        }
        
        mp[nums[i]] = i;
    }
    
    return {}; // No solution found
}

int main() {
    vector<int> nums = {2, 7, 11, 15};
    int target = 9;
    
    vector<int> result = twoSum(nums, target);
    
    cout << "[" << result[0] << ", " << result[1] << "]" << endl;
    
    return 0;
}`,
  language: 'cpp',
  difficulty: 'easy',
  tags: ['Array', 'Hash Table', 'Two Pointers'],
  isPublic: true
};

// Test functions
async function testRegisterUser() {
  console.log('🧪 Testing user registration...');
  
  try {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'testuser123',
        email: 'test@example.com',
        password: 'testpass123',
        fullName: 'Test User',
        institution: 'Test University'
      })
    });
    
    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Registration successful:', result.message);
      return result.data.accessToken;
    } else {
      console.log('❌ Registration failed:', result.message);
      return null;
    }
  } catch (error) {
    console.error('❌ Registration error:', error);
    return null;
  }
}

async function testLoginUser() {
  console.log('🧪 Testing user login...');
  
  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'testpass123'
      })
    });
    
    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Login successful:', result.message);
      return result.data.accessToken;
    } else {
      console.log('❌ Login failed:', result.message);
      return null;
    }
  } catch (error) {
    console.error('❌ Login error:', error);
    return null;
  }
}

async function testCreateExplanation(token) {
  console.log('🧪 Testing explanation creation...');
  
  try {
    const response = await fetch(`${API_BASE}/explanations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(testExplanation)
    });
    
    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Explanation created successfully:', result.data.explanation.title);
      return result.data.explanation._id;
    } else {
      console.log('❌ Explanation creation failed:', result.message);
      return null;
    }
  } catch (error) {
    console.error('❌ Explanation creation error:', error);
    return null;
  }
}

async function testGetExplanations() {
  console.log('🧪 Testing explanation listing...');
  
  try {
    const response = await fetch(`${API_BASE}/explanations`);
    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Explanations fetched successfully. Count:', result.data.explanations.length);
      return true;
    } else {
      console.log('❌ Failed to fetch explanations:', result.message);
      return false;
    }
  } catch (error) {
    console.error('❌ Explanation fetching error:', error);
    return false;
  }
}

async function testGetSingleExplanation(explanationId) {
  console.log('🧪 Testing single explanation fetch...');
  
  try {
    const response = await fetch(`${API_BASE}/explanations/${explanationId}`);
    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Single explanation fetched:', result.data.explanation.title);
      return true;
    } else {
      console.log('❌ Failed to fetch single explanation:', result.message);
      return false;
    }
  } catch (error) {
    console.error('❌ Single explanation fetch error:', error);
    return false;
  }
}

// Main test runner
async function runTests() {
  console.log('🚀 Starting API Tests for Golpocchole Codeforces...\n');
  
  // Test 1: User Registration
  let token = await testRegisterUser();
  
  // Test 2: If registration fails, try login
  if (!token) {
    token = await testLoginUser();
  }
  
  if (!token) {
    console.log('❌ Cannot proceed without authentication token');
    return;
  }
  
  console.log('🔑 Using token for authenticated requests\n');
  
  // Test 3: Create Explanation
  const explanationId = await testCreateExplanation(token);
  
  // Test 4: Get All Explanations
  await testGetExplanations();
  
  // Test 5: Get Single Explanation
  if (explanationId) {
    await testGetSingleExplanation(explanationId);
  }
  
  console.log('\n🎉 All tests completed!');
}

// Check if running in Node.js environment
if (typeof module !== 'undefined' && module.exports) {
  // For Node.js
  const fetch = require('node-fetch');
  runTests();
} else {
  // For browser
  runTests();
}

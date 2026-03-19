/**
 * Netlify Function: YouTube Data API 호출
 * 
 * 이 함수는 YouTube Data API를 사용하여 채널 및 영상 데이터를 가져옵니다.
 * API 키는 Netlify 환경 변수에 안전하게 저장됩니다.
 */

// Node.js 18+에서는 fetch가 내장되어 있어서 import 불필요

// YouTube API 설정
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

// 채널 ID 매핑
const CHANNEL_IDS = {
  'sudden-attack': 'UCMJhnmKJ6xwRIFL1ZFb9QrA',           // 서든어택 KR
  'sudden-attack-gl': 'UCqzFV2VdYLfPbOfuNHg6iYg',       // 서든어택 GL (Zero Point)
  'cs-online': 'UC-30TGwUNZ3CnjTkZKr0RvA',              // CS온라인
  'paradise-kr': 'UCioMGlKEUBiMa445Cw3S_dg',            // 낙원 KR
  'paradise-gl': 'UC_yhmCtqe5ZAaJVrCiJOq8A',            // 낙원 GL
  'the-finals': 'UCCYOO_eGn3xMSujJ8SF762w'              // THE FINALS
};

/**
 * 채널 통계 정보 가져오기
 */
async function getChannelStats(channelId, apiKey) {
  const url = `${YOUTUBE_API_BASE}/channels?part=statistics,snippet&id=${channelId}&key=${apiKey}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (!data.items || data.items.length === 0) {
      throw new Error(`Channel not found: ${channelId}`);
    }
    
    const channel = data.items[0];
    return {
      title: channel.snippet.title,
      subscribers: parseInt(channel.statistics.subscriberCount),
      totalViews: parseInt(channel.statistics.viewCount),
      videoCount: parseInt(channel.statistics.videoCount)
    };
  } catch (error) {
    console.error(`Error fetching channel stats for ${channelId}:`, error);
    throw error;
  }
}

/**
 * 채널의 최근 영상 목록 가져오기
 */
async function getRecentVideos(channelId, apiKey, maxResults = 10) {
  // 1. 채널의 uploads 플레이리스트 ID 가져오기
  const channelUrl = `${YOUTUBE_API_BASE}/channels?part=contentDetails&id=${channelId}&key=${apiKey}`;
  const channelResponse = await fetch(channelUrl);
  const channelData = await channelResponse.json();
  
  if (!channelData.items || channelData.items.length === 0) {
    throw new Error(`Channel not found: ${channelId}`);
  }
  
  const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;
  
  // 2. 최근 영상 목록 가져오기
  const playlistUrl = `${YOUTUBE_API_BASE}/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=${maxResults}&key=${apiKey}`;
  const playlistResponse = await fetch(playlistUrl);
  const playlistData = await playlistResponse.json();
  
  if (!playlistData.items) {
    return [];
  }
  
  // 3. 각 영상의 상세 정보 가져오기 (조회수, 좋아요, 댓글 등)
  const videoIds = playlistData.items.map(item => item.snippet.resourceId.videoId).join(',');
  const videosUrl = `${YOUTUBE_API_BASE}/videos?part=snippet,statistics,contentDetails&id=${videoIds}&key=${apiKey}`;
  const videosResponse = await fetch(videosUrl);
  const videosData = await videosResponse.json();
  
  // 4. 데이터 포맷팅
  const videos = videosData.items.map(video => {
    const snippet = video.snippet;
    const stats = video.statistics;
    const duration = video.contentDetails.duration;
    
    // ISO 8601 duration을 초로 변환
    const isShort = parseDuration(duration) <= 60;
    
    // 날짜 포맷팅 (YYYY-MM-DD)
    const publishDate = new Date(snippet.publishedAt);
    const formattedDate = publishDate.toISOString().split('T')[0];
    
    // URL 생성
    const videoUrl = isShort 
      ? `https://www.youtube.com/shorts/${video.id}`
      : `https://www.youtube.com/watch?v=${video.id}`;
    
    return {
      date: formattedDate,
      title: snippet.title,
      type: isShort ? 'shorts' : 'video',
      views: parseInt(stats.viewCount || 0),
      likes: parseInt(stats.likeCount || 0),
      comments: parseInt(stats.commentCount || 0),
      url: videoUrl
    };
  });
  
  return videos;
}

/**
 * ISO 8601 duration을 초로 변환
 * 예: PT1M30S -> 90초
 */
function parseDuration(duration) {
  const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
  const hours = (match[1] || '').replace('H', '') || 0;
  const minutes = (match[2] || '').replace('M', '') || 0;
  const seconds = (match[3] || '').replace('S', '') || 0;
  
  return parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds);
}

/**
 * 특정 기간의 채널 통계 계산
 * (YouTube Analytics API는 OAuth 필요하므로 간이 버전 사용)
 */
async function getChannelAnalytics(channelId, apiKey, startDate, endDate) {
  // 간이 버전: 최근 영상들의 통계를 집계
  const videos = await getRecentVideos(channelId, apiKey, 50);
  
  // 날짜 필터링
  const filteredVideos = videos.filter(video => {
    const videoDate = new Date(video.date);
    return videoDate >= new Date(startDate) && videoDate <= new Date(endDate);
  });
  
  // 집계
  const totalViews = filteredVideos.reduce((sum, v) => sum + v.views, 0);
  const avgLikes = filteredVideos.length > 0 
    ? Math.round(filteredVideos.reduce((sum, v) => sum + v.likes, 0) / filteredVideos.length)
    : 0;
  const avgComments = filteredVideos.length > 0
    ? Math.round(filteredVideos.reduce((sum, v) => sum + v.comments, 0) / filteredVideos.length)
    : 0;
  
  // 시청시간 추정 (평균 시청 시간 = 조회수의 40% × 5분)
  const estimatedWatchHours = Math.round(totalViews * 0.4 * 5 / 60);
  
  return {
    totalViews,
    watchHours: estimatedWatchHours,
    videoCount: filteredVideos.length,
    avgLikes,
    avgComments
  };
}

/**
 * Netlify Function Handler
 */
exports.handler = async (event, context) => {
  // CORS 헤더
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json'
  };
  
  // OPTIONS 요청 처리 (CORS preflight)
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }
  
  // API 키 확인
  const API_KEY = process.env.YOUTUBE_API_KEY;
  if (!API_KEY) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'YouTube API key not configured',
        message: 'Please set YOUTUBE_API_KEY in Netlify environment variables'
      })
    };
  }
  
  try {
    // 요청 파라미터 파싱
    const params = event.queryStringParameters || {};
    const startDate = params.startDate || new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const endDate = params.endDate || new Date().toISOString().split('T')[0];
    
    console.log(`Fetching data for period: ${startDate} ~ ${endDate}`);
    
    // 모든 채널 데이터 가져오기
    const results = {};
    
    for (const [gameKey, channelId] of Object.entries(CHANNEL_IDS)) {
      console.log(`Fetching data for ${gameKey}...`);
      
      try {
        // 채널 통계
        const channelStats = await getChannelStats(channelId, API_KEY);
        
        // 기간별 분석 (간이 버전)
        const analytics = await getChannelAnalytics(channelId, API_KEY, startDate, endDate);
        
        // 최근 영상
        const recentVideos = await getRecentVideos(channelId, API_KEY, 10);
        
        results[gameKey] = {
          channelName: channelStats.title,
          current: {
            subscribers: channelStats.subscribers,
            totalViews: analytics.totalViews,
            watchHours: analytics.watchHours,
            videoCount: analytics.videoCount
          },
          recentVideos: recentVideos.slice(0, 10) // 최대 10개
        };
        
        console.log(`✅ ${gameKey}: ${channelStats.subscribers} subscribers, ${analytics.totalViews} views`);
      } catch (error) {
        console.error(`Error fetching ${gameKey}:`, error);
        results[gameKey] = {
          error: error.message
        };
      }
    }
    
    // 응답 반환
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        period: {
          start: startDate,
          end: endDate
        },
        data: results,
        timestamp: new Date().toISOString()
      })
    };
    
  } catch (error) {
    console.error('Function error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Internal server error',
        message: error.message
      })
    };
  }
};

const API_BASE = '/api';

/**
 * API response type
 */
interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Make API request with error handling
 */
async function apiRequest<T>(
  endpoint: string,
  method: string = 'GET',
  body?: any
): Promise<T> {
  try {
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const data: ApiResponse<T> = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Request failed');
    }

    return data.data as T;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

/**
 * Create a new visit
 */
export async function createVisit(
  sessionId: string,
  visitorId: string,
  visitorName: string
): Promise<void> {
  await apiRequest('/visits', 'POST', {
    sessionId,
    visitorId,
    visitorName,
  });
}

/**
 * Record a click event
 */
export async function recordClickEvent(
  sessionId: string,
  visitorId: string,
  visitorName: string,
  eventType: string,
  questionNumber?: number,
  eventData?: any
): Promise<void> {
  await apiRequest('/events', 'POST', {
    sessionId,
    visitorId,
    visitorName,
    eventType,
    questionNumber,
    eventData: eventData ? JSON.stringify(eventData) : null,
  });
}

/**
 * Save an answer
 */
export async function saveAnswer(
  sessionId: string,
  visitorId: string,
  visitorName: string,
  questionNumber: number,
  questionText: string,
  answer: string
): Promise<void> {
  await apiRequest('/answers', 'POST', {
    sessionId,
    visitorId,
    visitorName,
    questionNumber,
    questionText,
    answer,
  });
}

/**
 * Submit date selection
 */
export async function submitDateSelection(
  sessionId: string,
  visitorId: string,
  visitorName: string,
  selectedDate: string,
  selectedTime: string
): Promise<void> {
  await apiRequest('/date-submissions', 'POST', {
    sessionId,
    visitorId,
    visitorName,
    selectedDate,
    selectedTime,
  });
}

/**
 * Complete a visit
 */
export async function completeVisit(sessionId: string): Promise<void> {
  await apiRequest('/visits/complete', 'POST', {
    sessionId,
  });
}

/**
 * Save or update user
 */
export async function saveUser(userId: string, userName: string): Promise<void> {
  await apiRequest('/users', 'POST', {
    userId,
    userName,
  });
}

/**
 * Get user by ID
 */
export async function getUserById(userId: string): Promise<{ userId: string; userName: string }> {
  return apiRequest(`/users/${userId}`, 'GET');
}

// Admin API calls

/**
 * Get admin statistics
 */
export async function getAdminStats(): Promise<any> {
  return apiRequest('/admin/stats', 'GET');
}

/**
 * Get all visits
 */
export async function getAdminVisits(filters?: {
  search?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
}): Promise<any[]> {
  const params = new URLSearchParams();
  if (filters?.search) params.append('search', filters.search);
  if (filters?.status) params.append('status', filters.status);
  if (filters?.startDate) params.append('startDate', filters.startDate);
  if (filters?.endDate) params.append('endDate', filters.endDate);
  
  const query = params.toString() ? `?${params.toString()}` : '';
  return apiRequest(`/admin/visits${query}`, 'GET');
}

/**
 * Get visit details
 */
export async function getVisitDetails(sessionId: string): Promise<any> {
  return apiRequest(`/admin/visits/${sessionId}`, 'GET');
}

/**
 * Export visits to CSV
 */
export async function exportVisitsCSV(): Promise<string> {
  const response = await fetch(`${API_BASE}/admin/export`);
  return response.text();
}

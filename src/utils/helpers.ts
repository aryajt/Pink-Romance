/**
 * Generate a unique session ID
 */
export function generateSessionId(): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 15);
  return `session_${timestamp}_${random}`;
}

/**
 * Get URL parameters safely
 */
export function getUrlParams(): { id: string; name: string } {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || '';
  const name = params.get('name') || '';
  
  // Decode Persian characters
  const decodedName = decodeURIComponent(name);
  
  return {
    id: sanitizeInput(id),
    name: sanitizeInput(decodedName),
  };
}

/**
 * Sanitize user input to prevent XSS
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>'"]/g, '')
    .trim()
    .substring(0, 100); // Limit length
}

/**
 * Format date for display (Persian)
 */
export function formatPersianDate(dateString: string): string {
  const date = new Date(dateString);
  const persianMonths = [
    'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
    'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
  ];
  
  const persianWeekdays = [
    'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'
  ];
  
  // Simple Gregorian to Jalali conversion (approximate)
  const gYear = date.getFullYear();
  const gMonth = date.getMonth() + 1;
  const gDay = date.getDate();
  
  // Rough conversion (for display purposes)
  const jYear = gYear - 621;
  const jMonth = gMonth > 3 ? gMonth - 3 : gMonth + 9;
  
  const weekday = persianWeekdays[date.getDay()];
  const month = persianMonths[jMonth - 1];
  
  return `${weekday}، ${gDay} ${month} ${jYear}`;
}

/**
 * Format time for display (Persian)
 */
export function formatPersianTime(timeString: string): string {
  if (!timeString) return '';
  
  const [hours, minutes] = timeString.split(':');
  return `ساعت ${convertToPersianNumbers(hours)}:${convertToPersianNumbers(minutes)}`;
}

/**
 * Convert numbers to Persian digits
 */
export function convertToPersianNumbers(num: string | number): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(num).replace(/\d/g, (digit) => persianDigits[parseInt(digit)]);
}

/**
 * Debounce function to prevent duplicate submissions
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Validate date format
 */
export function isValidDate(dateString: string): boolean {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
}

/**
 * Validate time format (HH:MM)
 */
export function isValidTime(timeString: string): boolean {
  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  return timeRegex.test(timeString);
}

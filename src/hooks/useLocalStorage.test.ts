import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  it('should use initial value when localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('testKey', 'initialValue'));

    expect(result.current[0]).toBe('initialValue');
  });

  it('should use value from localStorage if available', () => {
    localStorage.setItem('testKey', JSON.stringify('storedValue'));

    const { result } = renderHook(() => useLocalStorage('testKey', 'initialValue'));

    expect(result.current[0]).toBe('storedValue');
  });

  it('should update localStorage when value changes', () => {
    const { result } = renderHook(() => useLocalStorage('testKey', 'initialValue'));

    act(() => {
      result.current[1]('newValue');
    });

    expect(result.current[0]).toBe('newValue');
    expect(localStorage.getItem('testKey')).toBe(JSON.stringify('newValue'));
  });

  it('should work with objects', () => {
    const initialObject = { name: 'John', age: 30 };
    const { result } = renderHook(() => useLocalStorage('userKey', initialObject));

    expect(result.current[0]).toEqual(initialObject);

    const updatedObject = { name: 'Jane', age: 25 };
    act(() => {
      result.current[1](updatedObject);
    });

    expect(result.current[0]).toEqual(updatedObject);
    const stored = localStorage.getItem('userKey');
    if (stored) {
      expect(JSON.parse(stored)).toEqual(updatedObject);
    }
  });

  it('should work with arrays', () => {
    const initialArray = [1, 2, 3];
    const { result } = renderHook(() => useLocalStorage('arrayKey', initialArray));

    expect(result.current[0]).toEqual(initialArray);

    const updatedArray = [4, 5, 6];
    act(() => {
      result.current[1](updatedArray);
    });

    expect(result.current[0]).toEqual(updatedArray);
  });

  it('should handle invalid JSON in localStorage gracefully', () => {
    localStorage.setItem('invalidKey', 'invalid JSON');
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

    const { result } = renderHook(() => useLocalStorage('invalidKey', 'fallback'));

    expect(result.current[0]).toBe('fallback');
    consoleSpy.mockRestore();
  });

  it('should handle localStorage errors when saving', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage full');
    });

    const { result } = renderHook(() => useLocalStorage('testKey', 'value'));

    act(() => {
      result.current[1]('newValue');
    });

    expect(consoleSpy).toHaveBeenCalled();
    
    setItemSpy.mockRestore();
    consoleSpy.mockRestore();
  });

  it('should persist across hook re-renders', () => {
    const { result, rerender } = renderHook(() => useLocalStorage('persistKey', 'initial'));

    act(() => {
      result.current[1]('updated');
    });

    rerender();

    expect(result.current[0]).toBe('updated');
  });

  it('should work with boolean values', () => {
    const { result } = renderHook(() => useLocalStorage('boolKey', false));

    expect(result.current[0]).toBe(false);

    act(() => {
      result.current[1](true);
    });

    expect(result.current[0]).toBe(true);
    expect(localStorage.getItem('boolKey')).toBe('true');
  });

  it('should work with null values', () => {
    const { result } = renderHook(() => useLocalStorage<string | null>('nullKey', null));

    expect(result.current[0]).toBeNull();

    act(() => {
      result.current[1]('notNull');
    });

    expect(result.current[0]).toBe('notNull');
  });
});
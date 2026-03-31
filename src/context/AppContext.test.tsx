import { renderHook, act } from '@testing-library/react';
import { AppProvider, useApp } from './AppContext';
import { ReactNode } from 'react';

const wrapper = ({ children }: { children: ReactNode }) => (
  <AppProvider>{children}</AppProvider>
);

describe('AppContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should throw error when used outside AppProvider', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    
    expect(() => {
      renderHook(() => useApp());
    }).toThrow('useApp must be used within AppProvider');
    
    consoleSpy.mockRestore();
  });

  it('should provide context with user state', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    expect(result.current).toBeDefined();
    expect(result.current.user).toBeNull();
  });

  it('should provide login function', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    expect(typeof result.current.login).toBe('function');
  });

  it('should provide logout function', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    expect(typeof result.current.logout).toBe('function');
  });

  it('should provide setUser function', () => {
    const { result } = renderHook(() => useApp(), { wrapper });
    expect(typeof result.current.setUser).toBe('function');
  });

  it('should login with correct credentials', async () => {
    const { result } = renderHook(() => useApp(), { wrapper });

    let success = false;
    await act(async () => {
      success = await result.current.login('demo@careconnect.com', 'demo123');
    });

    expect(success).toBe(true);
  });

  it('should fail login with wrong credentials', async () => {
    const { result } = renderHook(() => useApp(), { wrapper });

    let success = false;
    await act(async () => {
      success = await result.current.login('wrong@email.com', 'wrong');
    });

    expect(success).toBe(false);
  });

  it('should logout user', async () => {
    const { result } = renderHook(() => useApp(), { wrapper });

    await act(async () => {
      await result.current.login('demo@careconnect.com', 'demo123');
    });

    act(() => {
      result.current.logout();
    });

    expect(result.current.user).toBeNull();
  });

  it('should save to localStorage on login', async () => {
    const { result } = renderHook(() => useApp(), { wrapper });

    await act(async () => {
      await result.current.login('demo@careconnect.com', 'demo123');
    });

    expect(localStorage.getItem('user')).toBeTruthy();
  });

  it('should clear localStorage on logout', async () => {
    const { result } = renderHook(() => useApp(), { wrapper });

    await act(async () => {
      await result.current.login('demo@careconnect.com', 'demo123');
    });

    act(() => {
      result.current.logout();
    });

    expect(localStorage.getItem('user')).toBeNull();
  });

  it('should set user directly with setUser', () => {
    const { result } = renderHook(() => useApp(), { wrapper });

    const testUser = {
      email: 'test@test.com',
      name: 'Test User',
      isAuthenticated: true
    };

    act(() => {
      result.current.setUser(testUser);
    });

    expect(result.current.user).toEqual(testUser);
  });

  it('should maintain state across renders', async () => {
    const { result, rerender } = renderHook(() => useApp(), { wrapper });

    await act(async () => {
      await result.current.login('demo@careconnect.com', 'demo123');
    });

    rerender();

    expect(result.current.user).toBeTruthy();
  });
});
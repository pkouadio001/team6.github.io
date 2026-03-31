import { renderHook, act } from '@testing-library/react';
import { useForm } from './useForm';

describe('useForm', () => {
  it('should initialize with default values', () => {
    const initialValues = { name: '', email: '' };
    const onSubmit = jest.fn();

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    expect(result.current.values).toEqual(initialValues);
    expect(result.current.errors).toEqual({});
    expect(result.current.isSubmitting).toBe(false);
  });

  it('should update values on change', () => {
    const initialValues = { name: '', email: '' };
    const onSubmit = jest.fn();

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    act(() => {
      result.current.handleChange({
        target: { name: 'name', value: 'John' }
      } as any);
    });

    expect(result.current.values).toEqual({ name: 'John', email: '' });
  });

  it('should handle multiple field changes', () => {
    const initialValues = { name: '', email: '', age: '0' };
    const onSubmit = jest.fn();

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    act(() => {
      result.current.handleChange({
        target: { name: 'name', value: 'John' }
      } as any);
    });

    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'john@test.com' }
      } as any);
    });

    expect(result.current.values).toEqual({
      name: 'John',
      email: 'john@test.com',
      age: '0'
    });
  });

  it('should call onSubmit when form is submitted', async () => {
    const initialValues = { name: 'John', email: 'john@test.com' };
    const onSubmit = jest.fn();

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    await act(async () => {
      await result.current.handleSubmit({
        preventDefault: jest.fn()
      } as any);
    });

    expect(onSubmit).toHaveBeenCalledWith(initialValues);
  });

  it('should set isSubmitting during submission', async () => {
    const initialValues = { name: 'John' };
    const onSubmit = jest.fn(async () => {
      await new Promise(resolve => setTimeout(resolve, 10));
    });

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    await act(async () => {
      await result.current.handleSubmit({
        preventDefault: jest.fn()
      } as any);
    });

    expect(result.current.isSubmitting).toBe(false);
  });

  it('should clear errors when field value changes', () => {
    const initialValues = { name: '' };
    const onSubmit = jest.fn();

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    act(() => {
      result.current.setErrors({ name: 'Name is required' });
    });

    expect(result.current.errors.name).toBe('Name is required');

    act(() => {
      result.current.handleChange({
        target: { name: 'name', value: 'John' }
      } as any);
    });

    expect(result.current.errors.name).toBeUndefined();
  });

  it('should reset form to initial values', () => {
    const initialValues = { name: '', email: '' };
    const onSubmit = jest.fn();

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    act(() => {
      result.current.handleChange({
        target: { name: 'name', value: 'John' }
      } as any);
    });

    act(() => {
      result.current.setErrors({ name: 'Error' });
    });

    expect(result.current.values.name).toBe('John');
    expect(result.current.errors.name).toBe('Error');

    act(() => {
      result.current.reset();
    });

    expect(result.current.values).toEqual(initialValues);
    expect(result.current.errors).toEqual({});
  });

  it('should handle async onSubmit with error', async () => {
    const initialValues = { name: 'John' };
    const error = new Error('Submit failed');
    const onSubmit = jest.fn(async () => {
      throw error;
    });
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    await act(async () => {
      await result.current.handleSubmit({
        preventDefault: jest.fn()
      } as any);
    });

    expect(consoleSpy).toHaveBeenCalledWith('Form submission error:', error);
    expect(result.current.isSubmitting).toBe(false);

    consoleSpy.mockRestore();
  });

  it('should work with textarea elements', () => {
    const initialValues = { message: '' };
    const onSubmit = jest.fn();

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    act(() => {
      result.current.handleChange({
        target: { name: 'message', value: 'Hello World' }
      } as any);
    });

    expect(result.current.values.message).toBe('Hello World');
  });

  it('should work with select elements', () => {
    const initialValues = { country: '' };
    const onSubmit = jest.fn();

    const { result } = renderHook(() => useForm(initialValues, onSubmit));

    act(() => {
      result.current.handleChange({
        target: { name: 'country', value: 'USA' }
      } as any);
    });

    expect(result.current.values.country).toBe('USA');
  });
});
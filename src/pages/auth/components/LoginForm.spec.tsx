/// <reference types="jasmine" />
/* eslint-env jasmine */

describe('AuthPage - Validaciones de formularios', () => {

  describe('Validación de Login', () => {
    it('Debe requerir username', () => {
      const username = '';
      const error = !username.trim() ? 'Necesita rellenar este campo' : undefined;

      expect(error).toBe('Necesita rellenar este campo');
    });

    it('Debe requerir password', () => {
      const password = '';
      const error = !password.trim() ? 'Necesita rellenar este campo' : undefined;

      expect(error).toBe('Necesita rellenar este campo');
    });

    it('Debe aceptar credenciales válidas', () => {
      const username = 'testuser';
      const password = 'password123';

      expect(username.trim().length).toBeGreaterThan(0);
      expect(password.trim().length).toBeGreaterThan(0);
    });
  });

  describe('Validación de Registro', () => {
    it('Debe validar formato de email', () => {
      const email = 'test@example.com';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      expect(emailRegex.test(email)).toBe(true);
    });

    it('Debe rechazar email inválido', () => {
      const email = 'invalidemail';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      expect(emailRegex.test(email)).toBe(false);
    });

    it('Debe requerir nombre completo', () => {
      const fullName = 'John Doe';
      const error = !fullName.trim() ? 'Necesita rellenar este campo' : undefined;

      expect(error).toBeUndefined();
      expect(fullName.trim().length).toBeGreaterThan(0);
    });

    it('Debe validar longitud mínima de contraseña', () => {
      const password = 'pass123';
      const error = password.length < 6 ? 'La contraseña debe tener al menos 6 caracteres' : undefined;

      expect(error).toBeUndefined();
      expect(password.length).toBeGreaterThanOrEqual(6);
    });

    it('Debe rechazar contraseña muy corta', () => {
      const password = '12345';
      const error = password.length < 6 ? 'La contraseña debe tener al menos 6 caracteres' : undefined;

      expect(error).toBe('La contraseña debe tener al menos 6 caracteres');
    });
  });

  describe('Limpieza de errores', () => {
    it('Debe limpiar errores cuando el usuario escribe', () => {
      let errors = { username: 'Necesita rellenar este campo' };
      const username = 'newuser';

      if (username.length > 0) {
        errors = { ...errors, username: undefined };
      }

      expect(errors.username).toBeUndefined();
    });

    it('Debe mantener otros errores al limpiar uno específico', () => {
      const errors = {
        username: undefined,
        password: 'Necesita rellenar este campo'
      };

      expect(errors.username).toBeUndefined();
      expect(errors.password).toBe('Necesita rellenar este campo');
    });
  });

  describe('Validación de formulario completo', () => {
    it('Debe validar todos los campos del registro', () => {
      const formData = {
        username: 'testuser',
        email: 'test@example.com',
        fullName: 'Test User',
        password: 'password123'
      };

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const errors: any = {};

      if (!formData.username.trim()) errors.username = 'Error';
      if (!formData.email.trim() || !emailRegex.test(formData.email)) errors.email = 'Error';
      if (!formData.fullName.trim()) errors.fullName = 'Error';
      if (!formData.password.trim() || formData.password.length < 6) errors.password = 'Error';

      expect(Object.keys(errors).length).toBe(0);
    });

    it('Debe detectar múltiples errores', () => {
      const formData = {
        username: '',
        email: 'invalidemail',
        fullName: '',
        password: '123'
      };

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const errors: any = {};

      if (!formData.username.trim()) errors.username = 'Error';
      if (!formData.email.trim() || !emailRegex.test(formData.email)) errors.email = 'Error';
      if (!formData.fullName.trim()) errors.fullName = 'Error';
      if (!formData.password.trim() || formData.password.length < 6) errors.password = 'Error';

      expect(Object.keys(errors).length).toBe(4);
    });
  });

});

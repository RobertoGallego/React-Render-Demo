# React Render Counter Demo

Este proyecto es una aplicación educativa de React + TypeScript que demuestra cómo funcionan los ciclos de renderizado en React y el comportamiento de los componentes cuando cambian sus dependencias.

## 🎯 Propósito

El objetivo principal es visualizar y comprender:
- Cuántas veces se renderiza cada componente
- Cómo las props afectan el re-renderizado de componentes hijos
- La diferencia entre componentes que reciben props dinámicas vs. componentes sin dependencias
- El uso de `useEffect` y sus arrays de dependencias

## 🏗️ Estructura del Proyecto

```
src/
├── App.tsx              # Componente principal
├── components/
│   ├── useRender.ts     # Hook personalizado para tracking de renders
│   ├── First.tsx        # Componente con dependencia de prop (counter)
│   ├── Second.tsx       # Componente sin dependencias
│   └── Third.tsx        # Componente sin dependencias
```

## 🔍 Componentes

### `useRender` Hook
Custom hook que proporciona:
- Un contador global que se incrementa cada segundo
- Una función `render()` para formatear el mensaje de renderizado

### `App` (Componente Principal)
- Renderiza una vez al montarse
- Muestra tres componentes hijos: First, Second y Third
- Pasa el contador como prop a `First`

### `First` Component
- Se re-renderiza cada vez que cambia la prop `counter` (cada segundo)
- Demuestra cómo las props causan re-renderizados

### `Second` y `Third` Components
- Solo se renderizan una vez al montarse
- No tienen dependencias en sus `useEffect`
- Demuestran componentes estables sin re-renderizados

## 🚀 Tecnologías

- **React 18.2** - Librería de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **pnpm** - Gestor de paquetes

## 📦 Instalación

```bash
# Instalar dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev

# Build para producción
pnpm build

# Preview de la build de producción
pnpm preview
```

## 💡 Qué Observar

Al ejecutar la aplicación, notarás:

1. **App**: Se renderiza 1 vez (montaje inicial)
2. **First**: Se renderiza continuamente (cada segundo cuando cambia `counter`)
3. **Second**: Se renderiza 1 vez (montaje inicial)
4. **Third**: Se renderiza 1 vez (montaje inicial)

Esto demuestra que solo los componentes con dependencias que cambian se re-renderizan, mientras que los demás permanecen estables.

## 🎓 Conceptos de React Demostrados

- **Component Lifecycle**: Montaje y actualización de componentes
- **Props & Re-rendering**: Cómo las props provocan re-renderizados
- **useEffect Dependencies**: Array de dependencias vacío vs. con dependencias
- **Custom Hooks**: Creación y uso de hooks personalizados
- **State Management**: Uso de `useState` para tracking local

## 📝 Notas

Este es un proyecto educativo diseñado para aprender los fundamentos de React. Es ideal para entender visualmente cómo React optimiza el renderizado y solo actualiza los componentes necesarios.

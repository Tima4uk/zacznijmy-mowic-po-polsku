import { CourseModule } from '@/types/curriculum';

const moduleCache = new Map<string, CourseModule>();

export function getLoadedModuleById(moduleId: string): CourseModule | undefined {
  return moduleCache.get(moduleId);
}

export async function loadModuleById(moduleId: string): Promise<CourseModule> {
  const cached = moduleCache.get(moduleId);
  if (cached) return cached;

  let loaded: CourseModule;
  switch (moduleId) {
    case 'mod-a1-01':
      loaded = (await import('./mod-a1-01')).MODULE_A1_01;
      break;
    case 'mod-a1-02':
      loaded = (await import('./mod-a1-02')).MODULE_A1_02;
      break;
    case 'mod-a1-03':
      loaded = (await import('./mod-a1-03')).MODULE_A1_03;
      break;
    case 'mod-a1-04':
      loaded = (await import('./mod-a1-04')).MODULE_A1_04;
      break;
    case 'mod-a1-05':
      loaded = (await import('./mod-a1-05')).MODULE_A1_05;
      break;
    case 'mod-a2-01':
      loaded = (await import('./mod-a2-01')).MODULE_A2_01;
      break;
    case 'mod-a2-02':
      loaded = (await import('./mod-a2-02')).MODULE_A2_02;
      break;
    case 'mod-a2-03':
      loaded = (await import('./mod-a2-03')).MODULE_A2_03;
      break;
    case 'mod-a2-04':
      loaded = (await import('./mod-a2-04')).MODULE_A2_04;
      break;
    case 'mod-a2-05':
      loaded = (await import('./mod-a2-05')).MODULE_A2_05;
      break;
    case 'mod-a2-06':
      loaded = (await import('./mod-a2-06')).MODULE_A2_06;
      break;
    case 'mod-a0-01':
    default:
      loaded = (await import('./mod-a0-01')).MODULE_A0_01;
      break;
  }

  moduleCache.set(loaded.id, loaded);
  return loaded;
}

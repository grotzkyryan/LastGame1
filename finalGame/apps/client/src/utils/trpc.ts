import { createTRPCContext } from '@trpc/tanstack-react-query';
import type { AppRouter } from '../../../server/src/routers/appRouter';

export const { TRPCProvider, useTRPC } = createTRPCContext< AppRouter >();

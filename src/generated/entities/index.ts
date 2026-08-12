import { buildEntitySchema } from '@vyapti/core';
import { Testing } from './testing.entity';
import { Testr } from './testr.entity';

export const entitySchemas = [
    buildEntitySchema(Testing),
    buildEntitySchema(Testr),
];

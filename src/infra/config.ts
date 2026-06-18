import 'dotenv/config';

export const config = {
  databaseUrl:
    process.env.DATABASE_URL ?? 'postgres://app:app@localhost:5432/notifications',
  port: Number(process.env.PORT ?? 3000),
};
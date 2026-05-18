"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const passport_1 = __importDefault(require("passport"));
const express_session_1 = __importDefault(require("express-session"));
const connect_pg_simple_1 = __importDefault(require("connect-pg-simple"));
const pg_1 = require("pg");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api');
    app.enableCors({ origin: true, credentials: true });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
    }));
    const configService = app.get(config_1.ConfigService);
    const databaseUrl = configService.get('DATABASE_URL');
    const sessionSecret = configService.get('SESSION_SECRET') ?? 'projectschool-session-secret';
    const PgSession = (0, connect_pg_simple_1.default)(express_session_1.default);
    const pool = new pg_1.Pool({ connectionString: databaseUrl });
    app.use((0, express_session_1.default)({
        store: new PgSession({
            pool,
            createTableIfMissing: true,
        }),
        secret: sessionSecret,
        resave: false,
        saveUninitialized: false,
        rolling: true,
        cookie: {
            httpOnly: true,
            sameSite: 'lax',
            secure: false,
            maxAge: 1000 * 60 * 60 * 24 * 30,
        },
    }));
    app.use(passport_1.default.initialize());
    app.use(passport_1.default.session());
    const port = Number(configService.get('PORT') ?? 3000);
    await app.listen(port);
}
bootstrap();
//# sourceMappingURL=main.js.map
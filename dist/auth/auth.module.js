"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const auth_controller_1 = require("./auth.controller");
const auth_service_1 = require("./auth.service");
const mobile_local_auth_guard_1 = require("./guards/mobile-local-auth.guard");
const web_local_auth_guard_1 = require("./guards/web-local-auth.guard");
const mobile_local_strategy_1 = require("./strategies/mobile-local.strategy");
const session_serializer_1 = require("./serializers/session.serializer");
const web_local_strategy_1 = require("./strategies/web-local.strategy");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [passport_1.PassportModule.register({ session: true })],
        controllers: [auth_controller_1.AuthController],
        providers: [
            auth_service_1.AuthService,
            session_serializer_1.SessionSerializer,
            web_local_strategy_1.WebLocalStrategy,
            mobile_local_strategy_1.MobileLocalStrategy,
            web_local_auth_guard_1.WebLocalAuthGuard,
            mobile_local_auth_guard_1.MobileLocalAuthGuard,
        ],
        exports: [auth_service_1.AuthService],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map
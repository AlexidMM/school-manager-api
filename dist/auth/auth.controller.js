"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const login_dto_1 = require("./dto/login.dto");
const mobile_local_auth_guard_1 = require("./guards/mobile-local-auth.guard");
const web_local_auth_guard_1 = require("./guards/web-local-auth.guard");
const WEB_SESSION_TTL = 1000 * 60 * 60 * 8;
const MOBILE_SESSION_TTL = 1000 * 60 * 60 * 24 * 365;
let AuthController = class AuthController {
    webLogin(req, _login) {
        if (req.session) {
            req.session.cookie.maxAge = WEB_SESSION_TTL;
        }
        return {
            message: 'Sesión web iniciada',
            user: req.user ?? null,
            sessionId: req.sessionID,
            expiresInMs: WEB_SESSION_TTL,
        };
    }
    mobileLogin(req, _login) {
        if (req.session) {
            req.session.cookie.maxAge = MOBILE_SESSION_TTL;
        }
        return {
            message: 'Sesión móvil iniciada',
            user: req.user ?? null,
            sessionId: req.sessionID,
            expiresInMs: MOBILE_SESSION_TTL,
        };
    }
    webMe(req) {
        return { user: req.user ?? null };
    }
    mobileMe(req) {
        return { user: req.user ?? null };
    }
    webLogout(req) {
        if (!req.logout) {
            if (req.session) {
                req.session.destroy(() => undefined);
            }
            return { message: 'Sesión web cerrada' };
        }
        req.logout((error) => {
            if (req.session) {
                req.session.destroy(() => undefined);
            }
            if (error) {
                throw error;
            }
        });
        return { message: 'Sesión web cerrada' };
    }
    mobileLogout(req) {
        if (!req.logout) {
            if (req.session) {
                req.session.destroy(() => undefined);
            }
            return { message: 'Sesión móvil cerrada' };
        }
        req.logout((error) => {
            if (req.session) {
                req.session.destroy(() => undefined);
            }
            if (error) {
                throw error;
            }
        });
        return { message: 'Sesión móvil cerrada' };
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.UseGuards)(web_local_auth_guard_1.WebLocalAuthGuard),
    (0, common_1.Post)('web/login'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, login_dto_1.LoginDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "webLogin", null);
__decorate([
    (0, common_1.UseGuards)(mobile_local_auth_guard_1.MobileLocalAuthGuard),
    (0, common_1.Post)('mobile/login'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, login_dto_1.LoginDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "mobileLogin", null);
__decorate([
    (0, common_1.Get)('web/me'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "webMe", null);
__decorate([
    (0, common_1.Get)('mobile/me'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "mobileMe", null);
__decorate([
    (0, common_1.Post)('web/logout'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "webLogout", null);
__decorate([
    (0, common_1.Post)('mobile/logout'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "mobileLogout", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth')
], AuthController);
//# sourceMappingURL=auth.controller.js.map
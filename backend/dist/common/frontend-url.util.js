"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.frontendUrl = frontendUrl;
const common_1 = require("@nestjs/common");
const LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i;
let avisado = false;
function frontendUrl() {
    const producao = process.env['NODE_ENV'] === 'production';
    const candidatos = [process.env['FRONTEND_URL'], process.env['SITE_URL']]
        .map((v) => v?.trim().replace(/\/+$/, ''))
        .filter((v) => !!v);
    const valido = producao ? candidatos.find((v) => !LOCAL.test(v)) : candidatos[0];
    if (producao && !avisado && candidatos.some((v) => LOCAL.test(v))) {
        avisado = true;
        new common_1.Logger('FRONTEND_URL').warn(`Endereço local ignorado em produção (${candidatos.find((v) => LOCAL.test(v))}). Cadastre FRONTEND_URL com o endereço público do site.`);
    }
    if (valido)
        return valido;
    if (candidatos.length)
        return candidatos[0];
    if (producao) {
        throw new Error('FRONTEND_URL ausente: defina o endereço público do site (ex.: https://calhas.discloud.app).');
    }
    return 'http://localhost:4204';
}
//# sourceMappingURL=frontend-url.util.js.map
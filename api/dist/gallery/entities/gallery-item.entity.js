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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GalleryItem = exports.GalleryCategory = void 0;
const typeorm_1 = require("typeorm");
var GalleryCategory;
(function (GalleryCategory) {
    GalleryCategory["BIRTHDAY"] = "birthday";
    GalleryCategory["NEW_YEAR"] = "new_year";
    GalleryCategory["CORPORATE"] = "corporate";
    GalleryCategory["WEDDING"] = "wedding";
    GalleryCategory["OTHER"] = "other";
})(GalleryCategory || (exports.GalleryCategory = GalleryCategory = {}));
let GalleryItem = class GalleryItem {
};
exports.GalleryItem = GalleryItem;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], GalleryItem.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], GalleryItem.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], GalleryItem.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], GalleryItem.prototype, "filename", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], GalleryItem.prototype, "originalName", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], GalleryItem.prototype, "mimeType", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], GalleryItem.prototype, "size", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'simple-enum',
        enum: GalleryCategory,
        default: GalleryCategory.OTHER,
    }),
    __metadata("design:type", String)
], GalleryItem.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], GalleryItem.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], GalleryItem.prototype, "sortOrder", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], GalleryItem.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], GalleryItem.prototype, "updatedAt", void 0);
exports.GalleryItem = GalleryItem = __decorate([
    (0, typeorm_1.Entity)('gallery_items')
], GalleryItem);
//# sourceMappingURL=gallery-item.entity.js.map
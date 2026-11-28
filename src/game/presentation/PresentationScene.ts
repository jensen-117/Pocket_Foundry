/// <reference types="vite/client" />
import { Scene } from 'phaser';
import { Presentation, W, H, assetPaths } from './presentation.js';

const layoutsKey = 'pf-layouts';

export class PresentationScene extends Scene {
    constructor() {
        super('PresentationScene');
    }

    preload() {
        this.load.setBaseURL(new URL(import.meta.env.BASE_URL, document.baseURI).href);
        this.load.setPath('assets/pocket_foundry/');
        this.load.json(layoutsKey, 'data/stagecraft_layouts.json');
    }

    create() {
        const layouts = this.cache.json.get(layoutsKey);
        if (!layouts || !Array.isArray(layouts.scenes) || !layouts.scenes.length) {
            this.showAssetError();
            return;
        }

        const paths = assetPaths(layouts);
        for (const path of paths) this.load.image('pf:' + path, path);
        this.load.once('complete', () => this.mountPresentation(layouts, paths));
        this.load.start();
    }

    private showAssetError() {
        this.add.text(W / 2, H / 2, 'Presentation assets are missing or unreadable.\nInstall the runtime assets from Handoff 004.', {
            align: 'center',
            wordWrap: { width: W - 48 }
        }).setOrigin(0.5);
    }

    private mountPresentation(layouts: unknown, paths: string[]) {
        if (paths.some(path => !this.textures.exists('pf:' + path))) {
            this.showAssetError();
            return;
        }

        const images: Record<string, CanvasImageSource> = {};
        for (const path of paths) images[path] = this.textures.get('pf:' + path).getSourceImage() as HTMLImageElement;

        const texture = this.textures.createCanvas('pf-presentation', W, H);
        if (!texture) throw new Error('Cannot create presentation canvas');
        this.add.image(0, 0, texture.key).setOrigin(0);

        const presentation = new Presentation(texture.getContext(), images, layouts);
        const redraw = () => {
            presentation.draw();
            texture.refresh();
        };
        redraw();

        this.time.addEvent({
            delay: 16,
            loop: true,
            callback: () => {
                presentation.tick(this.time.now);
                texture.refresh();
            }
        });
        this.events.once('shutdown', () => this.textures.remove(texture.key));

        this.input.on('pointerdown', (p: Phaser.Input.Pointer) => presentation.down(p.x, p.y));
        this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
            if (p.isDown) {
                presentation.move(p.x, p.y);
                redraw();
            }
        });
        this.input.on('pointerup', (p: Phaser.Input.Pointer) => {
            presentation.up(p.x, p.y);
            redraw();
        });
        this.input.on('pointerupoutside', () => {
            presentation.cancelPointer();
            redraw();
        });
        this.input.on('wheel', (_p: Phaser.Input.Pointer, _objects: unknown[], dx: number, dy: number) => {
            presentation.wheel(dx || dy);
            redraw();
        });
    }
}

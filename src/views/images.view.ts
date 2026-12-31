import Image from '../models/Image';
import getUploadUrl from '../utils/getUploadUrl';

export default {
    render(image: Image) {
        return {
            id: image.id,
            url: getUploadUrl(image.path),
        };
    },

    renderMany(images: Image[]) {
        return images.map(image => this.render(image));
    }
};
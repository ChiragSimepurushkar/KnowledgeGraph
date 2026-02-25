import { supabase } from '../config/supabase.js';

class ReviewModel {
    constructor(data) {
        Object.assign(this, data);
        this._id = data.id || data._id; // Map UUID id to Mongo _id
    }

    static async find(query) {
        let q = supabase.from('reviews').select('*');
        if (query && query.productId) {
            q = q.eq('productId', query.productId);
        }

        const { data, error } = await q;
        if (error) throw error;
        return data.map(r => new ReviewModel(r));
    }

    async save() {
        const id = this.id || this._id;

        const saveData = {
            image: this.image,
            userName: this.userName,
            review: this.review,
            rating: this.rating,
            userId: this.userId,
            productId: this.productId
        };

        if (!id) {
            const { data, error } = await supabase.from('reviews').insert([saveData]).select().single();
            if (error) throw error;
            Object.assign(this, { ...data, _id: data.id });
        } else {
            const { data, error } = await supabase.from('reviews').update(saveData).eq('id', id).select().single();
            if (error) throw error;
            Object.assign(this, { ...data, _id: data.id });
        }
        return this;
    }
}

export default ReviewModel;

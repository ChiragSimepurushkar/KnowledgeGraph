import { supabase } from '../config/supabase.js';

class UserModel {
    constructor(data) {
        Object.assign(this, data);
        this._id = data.id || data._id; // Map UUID id to Mongo _id
        this.signUpWithGoogle = data.signup_with_google;
        this.verify_email = data.verify_email;
        this.otpExpires = data.otp_expires ? new Date(data.otp_expires).getTime() : data.otpExpires;
        this.password = data.password_hash || data.password;
    }

    static async findOne(query) {
        let q = supabase.from('users').select('*');
        if (query.email) {
            q = q.eq('email', query.email);
        } else if (query._id) {
            q = q.eq('id', query._id);
        }

        const { data, error } = await q.maybeSingle();
        if (error || !data) return null;
        return new UserModel(data);
    }

    static async findById(id) {
        const { data, error } = await supabase.from('users').select('*').eq('id', id).maybeSingle();
        if (error || !data) return null;
        return new UserModel(data);
    }

    static async create(data) {
        // Handle Mongoose "null" string logic into actual nulls if required, but we will pass it direct
        const insertData = { ...data };
        if (insertData._id) delete insertData._id;

        const { data: created, error } = await supabase.from('users').insert([{
            name: insertData.name,
            email: insertData.email,
            password_hash: insertData.password,
            mobile: insertData.mobile,
            avatar: insertData.avatar,
            role: insertData.role,
            verify_email: insertData.verify_email,
            signup_with_google: insertData.signUpWithGoogle,
            otp: insertData.otp,
            otp_expires: insertData.otpExpires ? new Date(insertData.otpExpires).toISOString() : null
        }]).select().single();

        if (error) throw error;
        // Map back to expected mongoose fields for the returned model
        return new UserModel({
            ...created,
            password: created.password_hash,
            signUpWithGoogle: created.signup_with_google,
            otpExpires: created.otp_expires ? new Date(created.otp_expires).getTime() : null
        });
    }

    static async findByIdAndUpdate(id, updateData, options = {}) {
        // Map mongoose fields to supabase schema fields
        const mappedData = { ...updateData };
        if (mappedData.password) mappedData.password_hash = mappedData.password; delete mappedData.password;
        if (mappedData.signUpWithGoogle !== undefined) mappedData.signup_with_google = mappedData.signUpWithGoogle; delete mappedData.signUpWithGoogle;
        if (mappedData.otpExpires !== undefined) mappedData.otp_expires = mappedData.otpExpires ? new Date(mappedData.otpExpires).toISOString() : null; delete mappedData.otpExpires;

        const { data, error } = await supabase.from('users').update(mappedData).eq('id', id).select().single();
        if (error) throw error;
        return new UserModel({
            ...data,
            password: data.password_hash,
            signUpWithGoogle: data.signup_with_google,
            otpExpires: data.otp_expires ? new Date(data.otp_expires).getTime() : null
        });
    }

    static async find() {
        const { data, error } = await supabase.from('users').select('*');
        if (error) throw error;
        return data.map(u => new UserModel({ ...u, password: u.password_hash, signUpWithGoogle: u.signup_with_google }));
    }

    static async deleteMany(query) {
        if (query._id && query._id.$in) {
            const { data, error } = await supabase.from('users').delete().in('id', query._id.$in);
            if (error) throw error;
            return { deletedCount: query._id.$in.length };
        }
        throw new Error("deleteMany not implemented for this query");
    }

    async save() {
        const id = this.id || this._id;

        // Data mapping
        const saveData = {
            name: this.name,
            email: this.email,
            password_hash: this.password,
            mobile: this.mobile,
            avatar: this.avatar,
            role: this.role,
            verify_email: this.verify_email,
            signup_with_google: this.signUpWithGoogle,
            otp: this.otp,
            otp_expires: this.otpExpires ? new Date(this.otpExpires).toISOString() : null,
            refresh_token: this.refresh_token
        };

        if (!id) { // Insert
            const { data, error } = await supabase.from('users').insert([saveData]).select().single();
            if (error) throw error;
            Object.assign(this, { ...data, _id: data.id, password: data.password_hash, signUpWithGoogle: data.signup_with_google });
        } else { // Update
            const { data, error } = await supabase.from('users').update(saveData).eq('id', id).select().single();
            if (error) throw error;
            Object.assign(this, { ...data, _id: data.id, password: data.password_hash, signUpWithGoogle: data.signup_with_google });
        }
        return this;
    }
}

export default UserModel;

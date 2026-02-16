import { createStore } from 'vuex';
import api from '@/services/api';

const store = createStore({
	state() {
		return {
			loginStatus: false,
		};
	},

	getters: {
		isLoggedIn(state) {
			return state.loginStatus;
		},
	},

	mutations: {
		SET_USER(state, status) {
			state.loginStatus = status;
		},
		CLEAR_USER(state) {
			state.loginStatus = false;
		},
	},

	actions: {
		async fetchUser({ commit }) {
			try {
				const res = await api.get('/user/login-status', { withCredentials: true });
				commit('SET_USER', res.data.loginStatus);
			} catch {
				commit('CLEAR_USER');
			}
		},
		async logout({ commit }) {
			await api.post('/user/logout');
			commit('CLEAR_USER');
		},
	},
});

export default store;

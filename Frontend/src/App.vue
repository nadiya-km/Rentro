<template>
	<div>
		<adminNavbar v-if="$route.meta.showAdminNavbar" />
		<userNavbar
			v-else-if="isLoggedIn && (!$route.meta.hideMainNavbar || $route.meta.showUserNavbar)"
		/>
		<Navbar v-else-if="!isLoggedIn && !$route.meta.hideMainNavbar" />
		<Sidebar v-if="$route.meta.showAdminSidebar" />
		<router-view />
	</div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import Navbar from '@/components/navbar.vue';
import adminNavbar from '@/components/adminNavbar.vue';
import userNavbar from '@/components/userNavbar.vue';
import Sidebar from '@/components/sidebar.vue';

export default {
	components: {
		Navbar,
		adminNavbar,
		userNavbar,
		Sidebar,
	},

	computed: {
		...mapGetters(['isLoggedIn']),
	},

	async mounted() {
		await this.fetchUser(); // checks login on refresh
	},

	methods: {
		...mapActions(['fetchUser']),
	},
};
</script>

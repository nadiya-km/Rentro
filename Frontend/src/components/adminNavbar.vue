<template>
	<nav class="navbar navbar-expand-lg navbar-dark bg-dark px-3 fixed-top">
		<a class="navbar-brand d-flex align-items-center" href="#">
			<img src="@/assets/images/logo2.png" alt="Logo" height="40" class="mr-2" />
		</a>

		<button
			class="navbar-toggler"
			type="button"
			data-toggle="collapse"
			data-target="#adminNavbar"
			aria-controls="adminNavbar"
			aria-expanded="false"
			aria-label="Toggle navigation"
		>
			<span class="navbar-toggler-icon"></span>
		</button>

		<div class="collapse navbar-collapse justify-content-end" id="adminNavbar">
			<ul class="navbar-nav">

				<li class="nav-item d-lg-none">
					<router-link class="nav-link" to="/admin/dashboard">
						<i class="fa fa-home mr-2"></i>
						Dashboard
					</router-link>
				</li>

				<li class="nav-item d-lg-none">
					<router-link class="nav-link" to="/admin/manage-cars">
						<i class="fa fa-car mr-2"></i>
						Manage Cars
					</router-link>
				</li>

				<li class="nav-item d-lg-none">
					<router-link class="nav-link" to="/admin/add-car">
						<i class="fa fa-plus mr-2"></i>
						Add New Car
					</router-link>
				</li>

				<li class="nav-item d-lg-none">
					<router-link class="nav-link" to="/admin/users">
						<i class="fa fa-users mr-2"></i>
						Users
					</router-link>
				</li>

				<li class="nav-item d-lg-none">
					<router-link class="nav-link" to="/admin/booking">
						<i class="fa fa-book mr-2"></i>
						Bookings
					</router-link>
				</li>

				<li class="nav-item ml-3">
					<button @click="logout" class="btn btn-danger px-3">Logout</button>
				</li>
			</ul>
		</div>
	</nav>
</template>

<script>
import api from '@/services/api';

export default {
	name: 'adminNavbar',
	methods: {
		async logout() {
			const confirmLogout = window.confirm('Are you sure you want to logout?');

			if (!confirmLogout) return; 
			try {
				await api.post('/admin/logout', {}, { withCredentials: true });

				this.$router.push('/admin/login');
			} catch (err) {
				alert('Logout failed');
			}
		},
	},
};
</script>

<style scoped>
.navbar-brand img {
	object-fit: cover;
}
</style>

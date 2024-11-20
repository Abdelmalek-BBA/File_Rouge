// import Cookies from 'js-cookie';
// import { defineStore } from "pinia";


// export const useAppointmentStore = defineStore("appointmentsStore", {
//   state: () => ({
//     appointments: [],  // All appointments
//     selectedAppointment: null,  // For fetching a specific appointment
//     errors: {},
//   }),
//   actions: {
//     // Fetch appointments for post owner



//     // async fetchAppointment(appointmentId) {
//     //   const token = Cookies.get('token');
//     //   try {
//     //     const res = await fetch(`/api/appointments`, {
//     //       headers: {
//     //         Authorization: `Bearer ${token}`,
//     //       },
//     //     });
    
//     //     if (!res.ok) {
//     //       throw new Error(`Failed to fetch appointment: ${res.status}`);
//     //     }
    
//     //     const data = await res.json();
//     //     this.selectedAppointment = data.appointment;
//     //   } catch (error) {
//     //     console.error('Error fetching appointment:', error);
//     //     this.errors = { fetch: 'Unable to fetch appointment' };
//     //   }
//     // },
//     async fetchAppointments() {
//       const token = Cookies.get('token');
//       try {
//         const res = await fetch('/api/appointments', {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
    
//         if (!res.ok) {
//           throw new Error(`Failed to fetch appointments: ${res.status}`);
//         }
    
//         const data = await res.json();
//         this.appointments = data.appointments;  // Store fetched appointments
//       } catch (error) {
//         console.error('Error fetching appointments:', error);
//         this.errors = { fetch: 'Unable to fetch appointments' };
//       }
//     },
    
    
//     // Fetch a specific appointment by ID
//     async fetchAppointment(appointmentId) {
//       const token = Cookies.get('token');
//       try {
//         const res = await fetch(`/api/appointments/${appointmentId}`, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!res.ok) {
//           throw new Error(`Failed to fetch appointment: ${res.status}`);
//         }

//         const data = await res.json();
//         this.selectedAppointment = data.appointment;  // Store fetched appointment
//       } catch (error) {
//         console.error('Error fetching appointment:', error);
//         this.errors = { fetch: 'Unable to fetch appointment' };
//       }
//     },

//     // Accept an appointment
//     async acceptAppointment(appointmentId) {
//       const token = Cookies.get('token');
//       try {
//         const res = await fetch(`/api/appointments/${appointmentId}/accept`, {
//           method: 'PUT',
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!res.ok) {
//           throw new Error(`Failed to accept appointment: ${res.status}`);
//         }

//         const data = await res.json();
//         console.log(data.message);  // Log success message

//         // Update the appointment status locally after acceptance
//         const index = this.appointments.findIndex(app => app.id === appointmentId);
//         if (index !== -1) {
//           this.appointments[index].status = 'accepted';
//         }

//         if (this.selectedAppointment && this.selectedAppointment.id === appointmentId) {
//           this.selectedAppointment.status = 'accepted';
//         }

//       } catch (error) {
//         console.error('Error accepting appointment:', error);
//         this.errors = { accept: 'Unable to accept appointment' };
//       }
//     },

//     // Reject an appointment
//     async rejectAppointment(appointmentId) {
//       const token = Cookies.get('token');
//       try {
//         const res = await fetch(`/api/appointments/${appointmentId}/reject`, {
//           method: 'PUT',
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!res.ok) {
//           throw new Error(`Failed to reject appointment: ${res.status}`);
//         }

//         const data = await res.json();
//         console.log(data.message);  // Log success message

//         // Update the appointment status locally after rejection
//         const index = this.appointments.findIndex(app => app.id === appointmentId);
//         if (index !== -1) {
//           this.appointments[index].status = 'rejected';
//         }

//         if (this.selectedAppointment && this.selectedAppointment.id === appointmentId) {
//           this.selectedAppointment.status = 'rejected';
//         }

//       } catch (error) {
//         console.error('Error rejecting appointment:', error);
//         this.errors = { reject: 'Unable to reject appointment' };
//       }
//     }
//   }
// });
import Cookies from 'js-cookie';
import { defineStore } from "pinia";

export const useAppointmentStore = defineStore("appointmentsStore", {
  state: () => ({
    appointments: [],  // Initialize appointments as an empty array
    errors: {},
  }),
  
  actions: {

    async fetchAppointments() {
      const token = Cookies.get('token');
      try {
        const res = await fetch('/api/appointments', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
    
        if (!res.ok) {
          throw new Error(`Failed to fetch appointments: ${res.status}`);
        }
    
        const data = await res.json();
        this.appointments = data.appointments; // Ensure this is the user's appointments
      } catch (error) {
        console.error('Error fetching appointments:', error);
        this.errors = { fetch: 'Unable to fetch appointments' };
      }
    },
    
    async acceptAppointment(appointmentId) {
      const token = Cookies.get('token');
      try {
        const res = await fetch(`/api/appointments/${appointmentId}/accept`, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error(`Failed to accept appointment: ${res.status}`);
        }

        const data = await res.json();
        console.log(data.message);

        // Update the appointment status locally after acceptance
        const index = this.appointments.findIndex(app => app.id === appointmentId);
        if (index !== -1) {
          this.appointments[index].status = 'accepted';
        }
      } catch (error) {
        console.error('Error accepting appointment:', error);
        this.errors = { accept: 'Unable to accept appointment' };
      }
    },

    async rejectAppointment(appointmentId) {
      const token = Cookies.get('token');
      try {
        const res = await fetch(`/api/appointments/${appointmentId}/reject`, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error(`Failed to reject appointment: ${res.status}`);
        }

        const data = await res.json();
        console.log(data.message);

        // Update the appointment status locally after rejection
        const index = this.appointments.findIndex(app => app.id === appointmentId);
        if (index !== -1) {
          this.appointments[index].status = 'rejected';
        }
      } catch (error) {
        console.error('Error rejecting appointment:', error);
        this.errors = { reject: 'Unable to reject appointment' };
      }
    }
  }
});

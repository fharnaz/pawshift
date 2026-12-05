
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, SafeAreaView, Alert
} from 'react-native';

const initialShifts = [
  { id: 1, day: 'Tuesday', time: '08:00 – 12:00', task: 'Cat care and feeding', booked: true },
  { id: 2, day: 'Wednesday', time: '17:00 – 20:00', task: 'Cleaning and feeding', booked: false },
  { id: 3, day: 'Thursday', time: '09:00 – 12:00', task: 'General cat care', booked: false },
  { id: 4, day: 'Friday', time: '09:00 – 12:00', task: 'Shelter cleaning', booked: false },
  {
    id: 5,
    day: 'Friday',
    time: '18:00 – 18:30',
    task: 'Medication for Pätkä',
    booked: false,
    requiresTraining: true,
  },
];

const cats = [
  {
    name: 'Miro',
    type: 'Cat care',
    note: '⚠️ Miro may bite. Approach slowly and carefully.',
    medicine: 'No medication scheduled.',
  },
  {
    name: 'Pätkä',
    type: 'Medical care',
    note: 'Friendly cat. Follow the care instructions.',
    medicine: '💊 Medication at 18:00.',
  },
];

export default function App() {
  const [screen, setScreen] = useState('Home');
  const [shifts, setShifts] = useState(initialShifts);

  // Prototype user role: New Volunteer
const [userRole, setUserRole] = useState('New Volunteer');
const [largeText, setLargeText] = useState(false);
const nextShift = shifts.find(item => item.booked);

  const bookShift = (id) => {
  const shift = shifts.find(item => item.id === id);

  if (shift.booked) return;

  // Check volunteer training permissions
  if (shift.requiresTraining && userRole !== 'Trained Volunteer') {
    if (typeof window !== 'undefined') {
  window.alert(
    'Training Required\nOnly trained volunteers can book medication tasks.'
  );
} else {
  Alert.alert(
    'Training Required',
    'Only trained volunteers can book medication tasks.'
  );
}
return;
  }

  setShifts(current =>
    current.map(item =>
      item.id === id ? { ...item, booked: true } : item
    )
  );

  Alert.alert('Success', 'Your shift has been booked!');
};
const cancelShift = (id) => {
  setShifts(current =>
    current.map(item =>
      item.id === id ? { ...item, booked: false } : item
    )
  );

  Alert.alert(
    'Booking cancelled',
    'The shift is now available again.'
  );
};
  const renderHome = () => (
    <ScrollView>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>🐾 PawShift</Text>
          <Text style={styles.subtitle}>Cat Shelter Volunteer App</Text>
        </View>
        <Text style={styles.avatar}>👤</Text>
      </View>

      <View style={styles.welcome}>
        <Text
  style={[
    styles.welcomeTitle,
    { fontSize: largeText ? 32 : 26 }
  ]}
>
  Hello, Volunteer!
</Text>
       <Text
  style={[
    styles.welcomeText,
    { fontSize: largeText ? 18 : 14 }
  ]}
>
          Thank you for making a difference ❤️
        </Text>
      </View>

      <Text
  style={[
    styles.sectionTitle,
    { fontSize: largeText ? 23 : 19 }
  ]}
>
  Your next shift
</Text>

{nextShift ? (
  <View style={styles.shiftCard}>
    <Text style={styles.shiftDay}>
  {nextShift.day.toUpperCase()} · YOUR BOOKED SHIFT
</Text>
    <Text
  style={[
    styles.shiftTime,
    { fontSize: largeText ? 28 : 24 }
  ]}
>
  {nextShift.time}
</Text>
    <Text
  style={[
    styles.shiftTask,
    { fontSize: largeText ? 18 : 14 }
  ]}
>
  🐱 {nextShift.task}
</Text>
    <Text style={styles.confirmed}>✓ Confirmed</Text>
  </View>
) : (
  <View style={styles.shiftCard}>
    <Text style={styles.shiftTask}>
      You have no upcoming booked shifts.
    </Text>
    <Text style={styles.confirmed}>
      Visit Schedule to book a shift.
    </Text>
  </View>
)}

      <Text style={styles.sectionTitle}>Available shifts</Text>
      {shifts.filter(item => !item.booked).slice(0, 3).map(item => (
        <View style={styles.availableCard} key={item.id}>
          <View>
            <Text style={styles.availableDay}>{item.day}</Text>
            <Text style={styles.availableTime}>{item.time}</Text>
          </View>
          <TouchableOpacity
            style={styles.bookButton}
            onPress={() => setScreen('Schedule')}
          >
            <Text style={styles.bookText}>View</Text>
          </TouchableOpacity>
        </View>
      ))}

      <View style={styles.reminder}>
        <Text style={styles.reminderTitle}>🔔 Reminder</Text>
        <Text
  style={[
    styles.reminderText,
    { fontSize: largeText ? 18 : 14 }
  ]}
>
          Please check the cat care instructions before your next shift.
        </Text>
      </View>
    </ScrollView>
  );

  const renderSchedule = () => (
    <ScrollView>
      <View style={styles.header}>
        <Text style={styles.logo}>🐾 PawShift</Text>
      </View>
      <Text style={[
  styles.pageTitle,
  { fontSize: largeText ? 32 : 26 }
]}>
  Weekly Schedule
</Text>
     <Text
  style={[
    styles.pageSubtitle,
    { fontSize: largeText ? 19 : 14 }
  ]}
>
  Choose a shift that works for you.
</Text>

      <View style={styles.weekCard}>
        <Text style={styles.weekTitle}>THIS WEEK · SELECT YOUR SHIFT</Text>
        {shifts.map(item => (
          <View style={styles.scheduleCard} key={item.id}>
            <View>
              <Text
  style={[
    styles.availableDay,
    { fontSize: largeText ? 20 : 16 }
  ]}
>
  {item.day}
</Text>
              <Text
  style={[
    styles.availableTime,
    { fontSize: largeText ? 18 : 14 }
  ]}
>
  {item.time}
</Text>
              <Text
  style={[
    styles.taskText,
    { fontSize: largeText ? 18 : 13 }
  ]}
>
  {item.task}
</Text>
            </View>
            <View style={[styles.actionArea, { marginLeft: 15 }]}>
  {item.booked ? (
  <View>
    <Text
  style={[
    styles.bookedLabel,
    { fontSize: largeText ? 18 : 14 }
  ]}
>
  ✓ Booked
</Text>

    <TouchableOpacity
      style={[styles.bookButton, { marginTop: 8 }]}
      onPress={() => cancelShift(item.id)}
    >
      <Text style={[
  styles.bookText,
  { fontSize: largeText ? 17 : 14 }
]}>
  Cancel booking
</Text>
    </TouchableOpacity>
  </View>
) : item.requiresTraining && userRole !== 'Trained Volunteer' ? (
    <View>
     <Text style={{
  color: '#A16B24',
  fontWeight: 'bold',
  fontSize: largeText ? 17 : 13
}}>
  🔒 Training required
</Text>
      <TouchableOpacity
        style={[styles.bookButton, { marginTop: 8 }]}
        onPress={() => bookShift(item.id)}
      >
        <Text style={styles.bookText}>Book</Text>
      </TouchableOpacity>
    </View>
  ) : (
    <View>
      <Text style={{
  color: '#426B50',
  fontWeight: 'bold',
  fontSize: largeText ? 17 : 13
}}>
  ✓ Available
</Text>
      <TouchableOpacity
        style={[styles.bookButton, { marginTop: 8 }]}
        onPress={() => bookShift(item.id)}
      >
       <Text style={[
  styles.bookText,
  { fontSize: largeText ? 17 : 14 }
]}>
  Book
</Text>
      </TouchableOpacity>
    </View>
  )}
</View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderCats = () => (
    <ScrollView>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>🐾 PawShift</Text>
          <Text style={styles.subtitle}>Shelter information</Text>
        </View>
      </View>

      <Text style={[
  styles.pageTitle,
  { fontSize: largeText ? 32 : 26 }
]}>
  Cat Care & Profile
</Text>
      <Text
  style={[
    styles.pageSubtitle,
    { fontSize: largeText ? 19 : 14 }
  ]}
>
  Important information before your shift.
</Text>

      {cats.map((cat) => (
        <View style={styles.catCard} key={cat.name}>
          <Text style={styles.catEmoji}>🐱</Text>
        <Text
  style={[
    styles.catName,
    { fontSize: largeText ? 24 : 18 }
  ]}
>
  {cat.name}
</Text>
         <Text
  style={[
    styles.catType,
    { fontSize: largeText ? 18 : 13 }
  ]}
>
  {cat.type}
</Text>

          <View style={styles.catNote}>
            <Text
  style={[
    styles.catNoteText,
    { fontSize: largeText ? 19 : 14 }
  ]}
>
  {cat.note}
</Text>
          </View>

          <View style={styles.medicineBox}>
            <Text
  style={[
    styles.medicineText,
    { fontSize: largeText ? 19 : 14 }
  ]}
>
  {cat.medicine}
</Text>
          </View>
        </View>
      ))}

      <View style={styles.trainingCard}>
        <Text style={styles.trainingTitle}>🎓 Volunteer Training</Text>
        <Text style={styles.trainingRole}>Your role: {userRole}</Text>
        <Text style={[
  styles.trainingText,
  { fontSize: largeText ? 18 : 14 }
]}>
  You can perform general cat care tasks.
</Text>
        <View style={styles.warningBox}>
          <Text
  style={[
    styles.warningText,
    { fontSize: largeText ? 19 : 14 }
  ]}
>
            🔒 Medication tasks require trained volunteers. You cannot book
            or perform medication tasks independently.
          </Text>
        </View>
      </View>
    </ScrollView>
  );

const renderProfile = () => (
  <ScrollView>
    <View style={styles.header}>
      <Text style={styles.logo}>🐾 PawShift</Text>
    </View>

    <Text
      style={[
        styles.pageTitle,
        { fontSize: largeText ? 32 : 26 }
      ]}
    >
      Volunteer Profile
    </Text>

    <Text style={styles.pageSubtitle}>
      Manage your volunteer information and training.
    </Text>

    <View style={styles.trainingCard}>
      <Text style={[
  styles.trainingTitle,
  { fontSize: largeText ? 22 : 18 }
]}>
  🎓 Volunteer Training
</Text>

      <Text style={[
  styles.trainingRole,
  { fontSize: largeText ? 19 : 15 }
]}>
  Your role: {userRole}
</Text>

      <Text style={styles.trainingText}>
        Select your role for this prototype:
      </Text>

      <TouchableOpacity
        style={[styles.bookButton, { marginTop: 12 }]}
        onPress={() => setUserRole('New Volunteer')}
      >
        <Text style={styles.bookText}>New Volunteer</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.bookButton, { marginTop: 12 }]}
        onPress={() => setUserRole('Trained Volunteer')}
      >
        <Text style={styles.bookText}>Trained Volunteer</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.bookButton,
          {
            marginTop: 15,
            backgroundColor: largeText ? '#344C3A' : '#52785B'
          }
        ]}
        onPress={() => setLargeText(!largeText)}
      >
        <Text style={styles.bookText}>
          {largeText ? '✓ Large Text Enabled' : 'Enable Large Text'}
        </Text>
      </TouchableOpacity>

      <View style={styles.warningBox}>
        <Text
          style={[
            styles.warningText,
            { fontSize: largeText ? 19 : 14 }
          ]}
        >
          {userRole === 'New Volunteer'
            ? '🔒 You can book general cat care tasks. Medication tasks require training.'
            : '✓ You can book general cat care and medication tasks.'}
        </Text>
      </View>
    </View>
  </ScrollView>
);

const renderContent = () => {
  if (screen === 'Home') return renderHome();
  if (screen === 'Schedule') return renderSchedule();
  if (screen === 'Cats') return renderCats();
  return renderProfile();
};

  return (
    <SafeAreaView style={styles.container}>
      {renderContent()}

      <View style={styles.navigation}>
        <TouchableOpacity onPress={() => setScreen('Home')}>
          <Text style={screen === 'Home' ? styles.navActive : styles.navItem}>
            ⌂ {'\n'}Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen('Schedule')}>
          <Text style={screen === 'Schedule' ? styles.navActive : styles.navItem}>
            ▦ {'\n'}Schedule
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen('Cats')}>
          <Text style={screen === 'Cats' ? styles.navActive : styles.navItem}>
            🐱 {'\n'}Cats
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen('Profile')}>
  <Text style={screen === 'Profile' ? styles.navActive : styles.navItem}>
    ⚙ {'\n'}Profile
  </Text>
</TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F1' },
  header: {
    padding: 22, paddingTop: 35, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
  },
 logo: {
  fontSize: 25,
  fontWeight: 'bold',
  color: '#426B50',
  letterSpacing: 0.3,
},
  subtitle: { fontSize: 12, color: '#777', marginTop: 4 },
  avatar: { fontSize: 28, backgroundColor: '#E4EBDD', padding: 10, borderRadius: 30 },
  welcome: { marginHorizontal: 20, marginTop: 10, marginBottom: 25 },
  welcomeTitle: { fontSize: 25, fontWeight: 'bold', color: '#344C3A' },
  welcomeText: { fontSize: 14, color: '#777', marginTop: 7 },
  sectionTitle: {
    fontSize: 19, fontWeight: 'bold', color: '#344C3A',
    marginHorizontal: 20, marginBottom: 12, marginTop: 12,
  },
  shiftCard: {
    backgroundColor: '#E4EBDD', marginHorizontal: 20,
    padding: 20, borderRadius: 18, marginBottom: 20,
  },
  shiftDay: { color: '#55765B', fontSize: 12, fontWeight: 'bold' },
  shiftTime: { fontSize: 24, fontWeight: 'bold', color: '#344C3A', marginTop: 8 },
  shiftTask: { fontSize: 14, color: '#526653', marginTop: 8 },
  confirmed: { color: '#35623F', fontWeight: 'bold', fontSize: 12, marginTop: 14 },
  availableCard: {
    backgroundColor: '#FFFFFF', marginHorizontal: 20, marginBottom: 10,
    padding: 16, borderRadius: 14, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#E8E8DF',
  },
  availableDay: { fontSize: 16, fontWeight: 'bold', color: '#344C3A' },
  availableTime: { color: '#777', marginTop: 5 },
 bookButton: {
  backgroundColor: '#52785B',
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 10,
  minWidth: 90,
  alignItems: 'center',
},
  bookText: { color: '#FFFFFF', fontWeight: 'bold' },
  reminder: { backgroundColor: '#F1EBD9', margin: 20, padding: 17, borderRadius: 14 },
  reminderTitle: { fontWeight: 'bold', color: '#6E5B30', fontSize: 15 },
  reminderText: { color: '#756747', marginTop: 7, lineHeight: 21 },
  navigation: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  paddingVertical: 16,
  backgroundColor: '#FFFFFF',
  borderTopWidth: 1,
  borderColor: '#E8E8E8',
},
 navActive: {
  textAlign: 'center',
  color: '#426B50',
  fontWeight: 'bold',
  fontSize: 14,
},
  navItem: { textAlign: 'center', color: '#888', fontSize: 13 },
  pageTitle: { fontSize: 26, fontWeight: 'bold', color: '#344C3A', marginHorizontal: 20, marginTop: 10 },
  weekCard: { margin: 20, backgroundColor: '#E4EBDD', padding: 15, borderRadius: 18 },
  weekTitle: { fontSize: 13, fontWeight: 'bold', color: '#55765B', marginBottom: 10 },
  scheduleCard: { backgroundColor: '#FFFFFF', padding: 14, borderRadius: 13, marginBottom: 10 },
  taskText: {
  color: '#526653',
  fontSize: 13,
  marginTop: 8,
  lineHeight: 20,
},
  actionArea: { alignItems: 'flex-end', marginTop: 10 },
  bookedLabel: { color: '#35623F', fontWeight: 'bold' },
  catCard: {
    backgroundColor: '#FFFFFF', margin: 20, marginBottom: 5,
    padding: 18, borderRadius: 18, borderWidth: 1, borderColor: '#E8E8DF',
  },
  catEmoji: { fontSize: 36 },
  catName: { fontSize: 22, fontWeight: 'bold', color: '#344C3A', marginTop: 8 },
  catType: { color: '#777', marginTop: 3 },
  catNote: { backgroundColor: '#F1EBD9', padding: 12, borderRadius: 10, marginTop: 14 },
  catNoteText: { color: '#756747', lineHeight: 21 },
  medicineBox: { backgroundColor: '#E4EBDD', padding: 12, borderRadius: 10, marginTop: 10 },
  medicineText: { color: '#426B50', fontWeight: 'bold' },
  trainingCard: { backgroundColor: '#E4EBDD', margin: 20, padding: 18, borderRadius: 18 },
  trainingTitle: { fontSize: 19, fontWeight: 'bold', color: '#344C3A' },
  trainingRole: { color: '#426B50', fontWeight: 'bold', marginTop: 12 },
  trainingText: { color: '#526653', marginTop: 7 },
  warningBox: { backgroundColor: '#F1EBD9', padding: 13, borderRadius: 10, marginTop: 15 },
  warningText: { color: '#756747', lineHeight: 21 },
});

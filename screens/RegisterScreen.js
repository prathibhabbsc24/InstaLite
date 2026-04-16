import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function RegisterScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [year, setYear] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');

  return (

    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.logo}>Get started on Instagram</Text>

      <Text style={styles.subtitle}>
        Sign up to see photos and videos from your friends.
      </Text>

      {/* Email */}
      <Text style={styles.label}>Mobile number or email</Text>
      <TextInput
        placeholder="Mobile number or email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      {/* Password */}
      <Text style={styles.label}>Password</Text>
      <TextInput
        placeholder="Password"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {/* Birthday */}
      <Text style={styles.label}>Birthday</Text>

      <View style={styles.birthdayRow}>
        <TextInput
          placeholder="Month"
          style={styles.birthdayInput}
          value={month}
          onChangeText={setMonth}
        />

        <TextInput
          placeholder="Day"
          style={styles.birthdayInput}
          value={day}
          onChangeText={setDay}
        />

        <TextInput
          placeholder="Year"
          style={styles.birthdayInput}
          value={year}
          onChangeText={setYear}
        />
      </View>

      {/* Name */}
      <Text style={styles.label}>Name</Text>
      <TextInput
        placeholder="Full name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      {/* Username */}
      <Text style={styles.label}>Username</Text>
      <TextInput
        placeholder="Username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      {/* Info text */}
      <Text style={styles.infoText}>
        People who use our service may have uploaded your contact information to Instagram.
      </Text>

      <Text style={styles.infoText}>
        By tapping Submit, you agree to create an account and to Instagram's Terms,
        Privacy Policy and Cookies Policy.
      </Text>

      <Text style={styles.infoText}>
        The Privacy Policy describes the ways we can use the information we collect
        when you create an account.
      </Text>

      {/* KEEPING THIS PART SAME */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: 25,
    backgroundColor: '#fff'
  },

  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10
  },

  subtitle: {
    color: 'gray',
    marginBottom: 20
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: 10
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10
  },

  birthdayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },

  birthdayInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    width: '30%'
  },

  infoText: {
    fontSize: 12,
    color: 'gray',
    marginTop: 5
  },

  button: {
    backgroundColor: '#3897f0',
    padding: 12,
    borderRadius: 8,
    marginTop: 20
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  },

  link: {
    textAlign: 'center',
    marginTop: 20,
    color: '#0095f6'
  }

});
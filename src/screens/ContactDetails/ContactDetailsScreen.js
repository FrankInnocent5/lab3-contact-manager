import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useContacts} from '../../utils/ContactContext';
import {formatContactName} from '../../data/contactsData';
import {Colors, Fonts, Spacing, GlobalStyles} from '../../styles/globalStyles';

const ContactDetailsScreen = ({navigation, route}) => {
  const {contactId} = route.params;
  const {contacts, deleteContact, toggleFavorite} = useContacts();
  
  const contact = contacts.find(c => c.id === contactId);

  if (!contact) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[GlobalStyles.centered, {flex: 1}]}>
          <Text style={styles.errorText}>Contact not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const fullName = formatContactName(contact);
  const initials = `${contact.firstName[0]}${contact.lastName[0]}`.toUpperCase();

  const handleCall = useCallback(() => {
    const url = `tel:${contact.phone}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Phone calls are not supported on this device');
      }
    });
  }, [contact.phone]);

  const handleMessage = useCallback(() => {
    const url = `sms:${contact.phone}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'SMS is not supported on this device');
      }
    });
  }, [contact.phone]);

  const handleEmail = useCallback(() => {
    const url = `mailto:${contact.email}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Email is not supported on this device');
      }
    });
  }, [contact.email]);

  const handleEdit = useCallback(() => {
    navigation.navigate('AddContact', {contact});
  }, [navigation, contact]);

  const handleDelete = useCallback(() => {
    Alert.alert(
      'Delete Contact',
      `Are you sure you want to delete ${fullName}?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteContact(contactId);
            navigation.goBack();
          },
        },
      ]
    );
  }, [contactId, fullName, deleteContact, navigation]);

  const handleToggleFavorite = useCallback(async () => {
    await toggleFavorite(contactId);
  }, [contactId, toggleFavorite]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Avatar */}
        <View style={styles.header}>
          {contact.avatar ? (
            <Image
              source={{uri: contact.avatar}}
              style={styles.avatar}
              accessible={true}
              accessibilityRole="image"
              accessibilityLabel={`${fullName} profile picture`}
            />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
          )}
          
          <Text style={styles.name}>{fullName}</Text>
          {contact.company && (
            <Text style={styles.company}>{contact.company}</Text>
          )}

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleToggleFavorite}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={contact.favorite ? 'Remove from favorites' : 'Add to favorites'}>
            <Icon
              name={contact.favorite ? 'star' : 'star-border'}
              size={28}
              color={contact.favorite ? Colors.secondary : Colors.text.secondary}
            />
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleCall}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Call contact">
            <View style={styles.actionIconContainer}>
              <Icon name="phone" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleMessage}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Message contact">
            <View style={styles.actionIconContainer}>
              <Icon name="message" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Message</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleEmail}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Email contact">
            <View style={styles.actionIconContainer}>
              <Icon name="email" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.actionText}>Email</Text>
          </TouchableOpacity>
        </View>

        {/* Contact Information */}
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Icon name="phone" size={20} color={Colors.text.secondary} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>{contact.phone}</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Icon name="email" size={20} color={Colors.text.secondary} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>{contact.email}</Text>
            </View>
          </View>

          {contact.company && (
            <View style={styles.infoItem}>
              <Icon name="business" size={20} color={Colors.text.secondary} />
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Company</Text>
                <Text style={styles.infoValue}>{contact.company}</Text>
              </View>
            </View>
          )}

          {contact.notes && (
            <View style={styles.infoItem}>
              <Icon name="notes" size={20} color={Colors.text.secondary} />
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Notes</Text>
                <Text style={styles.infoValue}>{contact.notes}</Text>
              </View>
            </View>
          )}
        </View>

        {/* Edit and Delete Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.editButton]}
            onPress={handleEdit}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Edit contact">
            <Icon name="edit" size={20} color={Colors.text.light} />
            <Text style={styles.buttonText}>Edit Contact</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.deleteButton]}
            onPress={handleDelete}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Delete contact">
            <Icon name="delete" size={20} color={Colors.text.light} />
            <Text style={styles.buttonText}>Delete Contact</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    ...GlobalStyles.container,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: Spacing.md,
  },
  avatarPlaceholder: {
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.text.light,
    fontSize: Fonts.xlarge,
    fontWeight: 'bold',
  },
  name: {
    fontSize: Fonts.xlarge,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  company: {
    fontSize: Fonts.medium,
    color: Colors.text.secondary,
  },
  favoriteButton: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    padding: Spacing.sm,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  actionText: {
    fontSize: Fonts.small,
    color: Colors.text.primary,
  },
  infoContainer: {
    padding: Spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoTextContainer: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  infoLabel: {
    fontSize: Fonts.small,
    color: Colors.text.secondary,
    marginBottom: Spacing.xs,
  },
  infoValue: {
    fontSize: Fonts.medium,
    color: Colors.text.primary,
  },
  buttonContainer: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: 8,
    gap: Spacing.sm,
  },
  editButton: {
    backgroundColor: Colors.primary,
  },
  deleteButton: {
    backgroundColor: Colors.accent,
  },
  buttonText: {
    color: Colors.text.light,
    fontSize: Fonts.medium,
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: Fonts.large,
    color: Colors.text.secondary,
  },
});

export default ContactDetailsScreen;

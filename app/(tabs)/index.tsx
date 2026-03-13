import { Text } from '@react-navigation/elements';
import { Platform, StyleSheet, View, TextInput,FlatList, SectionList, Button } from 'react-native';
import { useState } from 'react';


export default function HomeScreen() {
  const [typeInput, setType] = useState('');
  const [tagInput, setName] = useState('');

  const [untypeTags, setUntypeTags] = useState([]);
  const [typedTags, setTypedTags] = useState([]);

  const getRandColor = () => {
    const letter = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letter[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const handleClearItems = () => {
    setType('');
    setName('');
  };

  const handleAddItem = () => {
    if (!tagInput.trim()) return;

    if (typeInput.trim() === '') {
      setUntypeTags([...untypeTags, tagInput.trim()]);
    } else {
      const type = typeInput.trim();
      const existsTypeInd = typedTags.findIndex((item) => item.title.toLowerCase() === type.toLowerCase());

      if (existsTypeInd !== -1) {
        
        const updatedSections = [...typedTags];
        updatedSections[existsTypeInd].data = [...updatedSections[existsTypeInd].data, tagInput.trim()];
        setTypedTags(updatedSections);
      } else {
        const newSection = {
          title: type,
          data: [tagInput.trim()],
          color: getRandColor(),
        };
        setTypedTags([...typedTags, newSection]);
      }
    }
    handleClearItems();
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.mainContainer}>
        <View style={styles.inputBlock}>
          <Text>Введіть тип</Text>
          <TextInput
            value={typeInput} 
            onChangeText={setType}
            style={styles.input}
          />
          <Text>Введіть назву</Text>
          <TextInput
            value={tagInput} 
            onChangeText={setName}
            style={styles.input}
          />
          <View style={styles.buttonRow}>
            <Button title="Додати" onPress={handleAddItem} disabled={!tagInput.trim()} />
            <Button title="Очистити" onPress={handleClearItems} />
          </View>
        </View>

        <View style={styles.horizontalWrapper}>
          <FlatList
            horizontal
            data={untypeTags}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.untag}>
                <Text>{item}</Text>
              </View>
            )}
          />
        </View>

        <View style={{ flex: 1 }}>
          <SectionList
            sections={typedTags}
            keyExtractor={(item, index) => item + index}
            renderSectionHeader={({ section: { title, color } }) => (
              <View style={[styles.sectionHeader, { backgroundColor: color }]}>
                <Text style={styles.sectionHeaderText}>{title}</Text>
              </View>
            )}
            renderItem={({ item }) => (
              <View style={styles.tagItem}>
                <Text>• {item}</Text>
              </View>
            )}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    padding: 10,
  },
  inputBlock: {
    marginBottom: 10,
  },
  input: {
    height: 40,
    marginVertical: 8,
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    borderColor: '#ccc',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 5,
  },
  horizontalWrapper: {
    height: 50,
    marginVertical: 10,
  },
  untag: {
    backgroundColor: '#e0e0e0',
    padding: 10,
    borderRadius: 20,
    marginRight: 8,
    height: 40,
    justifyContent: 'center',
  },
  sectionHeader: {
    padding: 8,
    marginTop: 10,
    borderRadius: 5,
  },
  sectionHeaderText: {
    fontWeight: 'bold',
    color: '#fff',
  },
  tagItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

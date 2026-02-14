import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const MONTHS = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

export default function CustomCalendar() {
  const [activeDate, setActiveDate] = useState(new Date());

  // Logique pour générer les jours du mois
  const generateMatrix = () => {
    const matrix: any = [];
    const year = activeDate.getFullYear();
    const month = activeDate.getMonth();

    // Premier jour du mois (0 = Dimanche, 1 = Lundi...)
    let firstDay = new Date(year, month, 1).getDay();
    // Ajustement pour commencer par Lundi (si 0, devient 6)
    firstDay = firstDay === 0 ? 6 : firstDay - 1;

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let counter = 1;
    for (let row = 0; row < 6; row++) {
      matrix[row] = [];
      for (let col = 0; col < 7; col++) {
        if (row === 0 && col < firstDay) {
          matrix[row][col] = null; // Case vide
        } else if (counter <= daysInMonth) {
          matrix[row][col] = counter++;
        } else {
          matrix[row][col] = null; // Case vide après la fin du mois
        }
      }
      // Arrêter de générer des lignes si le mois est fini
      if (counter > daysInMonth && row > 3) break;
    }
    return matrix;
  };

  const changeMonth = (n: any) => {
    const newDate = new Date(activeDate.setMonth(activeDate.getMonth() + n));
    setActiveDate(new Date(newDate));
  };

  const matrix = generateMatrix();

  return (
    <View style={styles.container}>
      {/* Header : Mois et Navigation */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => changeMonth(-1)}>
          <Text style={styles.navText}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.monthTitle}>
          {MONTHS[activeDate.getMonth()]} {activeDate.getFullYear()}
        </Text>
        <TouchableOpacity onPress={() => changeMonth(1)}>
          <Text style={styles.navText}>{">"}</Text>
        </TouchableOpacity>
      </View>

      {/* Jours de la semaine */}
      <View style={styles.weekDays}>
        {DAYS.map((day) => (
          <Text key={day} style={styles.weekDayText}>
            {day}
          </Text>
        ))}
      </View>

      {/* Grille des jours */}
      {matrix.map((row: any, rowIndex: any) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((item: any, colIndex: any) => (
            <TouchableOpacity
              key={colIndex}
              style={[
                styles.dayCell,
                item === new Date().getDate() &&
                activeDate.getMonth() === new Date().getMonth()
                  ? styles.today
                  : {},
              ]}
            >
              <Text style={styles.dayText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3,
    margin: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    alignItems: "center",
  },
  monthTitle: { fontSize: 18, fontWeight: "bold" },
  navText: { fontSize: 24, paddingHorizontal: 15, color: "#007AFF" },
  weekDays: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: 10,
  },
  weekDayText: {
    flex: 1,
    textAlign: "center",
    fontWeight: "600",
    color: "#888",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 5,
  },
  dayCell: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  dayText: { fontSize: 16 },
  today: {
    backgroundColor: "#007AFF33",
    borderWidth: 1,
    borderColor: "#007AFF",
  },
});

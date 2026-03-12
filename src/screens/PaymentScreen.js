import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    Image,
    TextInput,
    Linking,
    ActivityIndicator,
    Platform,
} from 'react-native';

/* ===========================
   UPI APPS (UI ONLY)
=========================== */
const UPI_APPS = [
    {
        id: 'PHONEPE',
        label: 'PhonePe',
        icon: require('../assets/upi/phonepe.png'),
    },
    {
        id: 'GPAY',
        label: 'Google Pay',
        icon: require('../assets/upi/gpay.png'),
    },
    {
        id: 'PAYTM',
        label: 'Paytm',
        icon: require('../assets/upi/paytm.png'),
    },
    {
        id: 'BHIM',
        label: 'BHIM UPI',
        icon: require('../assets/upi/bhim.png'),
    },
];

const API_URL =
    'https://dev.paymate.in/beta/PartnerStack/api/v1/CollectPayments';

const PaymentScreen = () => {
    const [selectedApp, setSelectedApp] = useState(null);
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);

    /* ===========================
       GENERATE UNIQUE ORDER ID
    =========================== */
    const generateOrderId = () => {
        const now = new Date();
        const pad = n => (n < 10 ? `0${n}` : n);

        return (
            'Ordupi' +
            now.getFullYear() +
            pad(now.getMonth() + 1) +
            pad(now.getDate()) +
            pad(now.getHours()) +
            pad(now.getMinutes()) +
            pad(now.getSeconds())
        );
    };



    const openUpi = async paymentUrl => {
        console.log('🔗 PAYMENT URL:', paymentUrl);

        const packageMap = {
            PHONEPE: 'com.phonepe.app',
            GPAY: 'com.google.android.apps.nbu.paisa.user',
            PAYTM: 'net.one97.paytm',
            BHIM: 'in.org.npci.upiapp',
        };

        try {
            if (Platform.OS === 'android') {
                const packageName = packageMap[selectedApp];

                let finalUrl = paymentUrl;

                // ✅ Force selected app if package exists
                if (packageName) {
                    finalUrl = `${paymentUrl}&package=${packageName}`;
                }

                console.log('🚀 FINAL UPI URL:', finalUrl);

                await Linking.openURL(finalUrl);
            } else {
                const supported = await Linking.canOpenURL(paymentUrl);
                if (!supported) {
                    Alert.alert('Error', 'No UPI app found');
                    return;
                }
                await Linking.openURL(paymentUrl);
            }
        } catch (err) {
            console.log('❌ UPI OPEN ERROR:', err);
            Alert.alert(
                'Unable to open app',
                'Selected UPI app may not be installed'
            );
        }
    };
    /* ===========================
       CONTINUE BUTTON
    =========================== */
    const onContinue = async () => {
        if (!selectedApp) {
            Alert.alert('Error', 'Please select a UPI app');
            return;
        }

        if (!amount || Number(amount) <= 0) {
            Alert.alert('Error', 'Please enter valid amount');
            return;
        }

        const orderId = generateOrderId();

        const payload = {
            CollectionDetails: [
                {
                    TransactionDetails: {
                        OrderID: orderId,
                        CompanyName: 'Antara',
                        ReferenceCode: '',
                        ContactXpressID: 'AAAA014TQ3',
                        PaymentMode: 'UPI',
                        Remarks: 'Test for collection',
                    },
                    INVOICE: {
                        InvoiceNumber: '',
                        InvoiceStartDate: '',
                        InvoiceTerm: '',
                        InvoiceAmount: amount,
                        GSTType: '',
                        GST: '',
                    },
                    SplitMDR: {
                        BuyerCharges: '0',
                        SupplierCharges: '100',
                    },
                    DeviceOS: 'ANDROID',
                    TargetApp: selectedApp,
                },
            ],
        };

        console.log('📤 REQUEST BODY:\n', JSON.stringify(payload, null, 2));

        try {
            setLoading(true);

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',

                    // ✅ REQUIRED HEADERS
                    MerchantId:
                        'D833050E-C073-4A55-BB6D-ECC4AABD1C80',
                    TerminalId:
                        '47E1303F-1894-4D3C-A9E6-B257051A1DAC',
                    BusinessXpressID: 'AAAA014TQ7',
                },
                body: JSON.stringify(payload),
            });

            const raw = await response.text();
            console.log('📥 RAW RESPONSE:', raw);

            const result = JSON.parse(raw);
            console.log('📥 PARSED RESPONSE:', result);

            if (result?.StatusCode !== '000') {
                throw new Error(result?.Description || 'Payment failed');
            }

            const paymentUrl =
                result?.DetailedSummary?.[0]?.PaymentURL;

            if (!paymentUrl) {
                throw new Error('Payment URL not received');
            }

            Alert.alert(
                'Payment Initiated',
                'Proceed to UPI app',
                [
                    {
                        text: 'Continue',
                        onPress: () => openUpi(paymentUrl),
                    },
                ]
            );
        } catch (error) {
            console.log('❌ API ERROR:', error);
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    const isDisabled = !selectedApp || !amount || loading;

    /* ===========================
       UI (UNCHANGED)
    =========================== */
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Select UPI App</Text>

            {UPI_APPS.map(app => (
                <TouchableOpacity
                    key={app.id}
                    style={[
                        styles.card,
                        selectedApp === app.id && styles.selectedCard,
                    ]}
                    onPress={() => setSelectedApp(app.id)}
                >
                    <View style={styles.row}>
                        <Image source={app.icon} style={styles.icon} />
                        <Text style={styles.label}>{app.label}</Text>
                        {selectedApp === app.id && (
                            <Text style={styles.check}>✓</Text>
                        )}
                    </View>
                </TouchableOpacity>
            ))}

            <View style={styles.amountBox}>
                <Text style={styles.rupee}>₹</Text>
                <TextInput
                    value={amount}
                    onChangeText={setAmount}
                    placeholder="Enter amount"
                    keyboardType="numeric"
                    style={styles.amountInput}
                />
            </View>

            <TouchableOpacity
                style={[
                    styles.button,
                    isDisabled && { opacity: 0.5 },
                ]}
                onPress={onContinue}
                disabled={isDisabled}
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Continue</Text>
                )}
            </TouchableOpacity>
        </View>
    );
};

export default PaymentScreen;

/* ===========================
   STYLES (UNCHANGED)
=========================== */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f6fa',
        padding: 20,
    },
    heading: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 16,
    },
    card: {
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        marginBottom: 12,
    },
    selectedCard: {
        borderColor: '#1a73e8',
        backgroundColor: '#eef4ff',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        width: 42,
        height: 42,
        borderRadius: 10,
        marginRight: 14,
    },
    label: {
        fontSize: 16,
        flex: 1,
    },
    check: {
        fontSize: 18,
        color: '#1a73e8',
        fontWeight: '700',
    },
    amountBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        marginTop: 10,
    },
    rupee: {
        fontSize: 22,
        fontWeight: '700',
        marginRight: 6,
    },
    amountInput: {
        fontSize: 22,
        flex: 1,
    },
    button: {
        backgroundColor: '#1a73e8',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
});